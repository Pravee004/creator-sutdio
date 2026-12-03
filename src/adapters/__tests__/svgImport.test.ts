// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { render } from '@testing-library/react';
import {
  extractScopedSvgContent,
  parseSvgToArtworkDocument,
  recoverArtworkFromSourceSvg,
  sanitizeSvgMarkup,
} from '../svg/svgSanitizer';
import { ArtworkSvgNodes, ArtworkThumbnail } from '../../components/render/ArtworkRenderer';

const APPLE_LIKE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="100" viewBox="0 0 96 100">
<defs><linearGradient id="fruit" x2=".7" y2="1"><stop stop-color="#ff975f"/><stop offset=".28" stop-color="#ed6240"/><stop offset="1" stop-color="#ac3f32"/></linearGradient></defs>
<ellipse cx="48" cy="95" rx="26" ry="4" fill="#3a6b47" opacity=".18"/>
<path d="M44 32q4-12 0-24 2-4 7-2 6 12 0 26Z" fill="#694d31" />
<path d="M50 22Q60 0 83 6 75 24 50 22Z" fill="#397d4f" />
<path d="M48 31q10-8 24-5 19 4 18 26-1 22-15 35-8 10-20 7-6-3-10-2-10 5-20-3Q7 75 6 52 4 32 19 26q14-6 29 5Z" fill="url(#fruit)" />
</svg>`;

describe('SVG Import & Rendering Pipeline', () => {
  it('imports SVG paths, groups, objectBoundingBox gradients, and artboard dimensions', () => {
    const san = sanitizeSvgMarkup(APPLE_LIKE_SVG);
    expect(san.ok).toBe(true);
    if (!san.ok) return;

    const art = parseSvgToArtworkDocument(san.svg, 'Apple');
    expect(art.rootNodeIds.length).toBe(4);
    expect(art.artboard).toEqual({ width: 96, height: 100 });
    expect(art.sourceSvg).toBeDefined();

    const { container } = render(createElement(ArtworkThumbnail, { artwork: art }));
    expect(container.querySelectorAll('ellipse').length).toBe(1);
    expect(container.querySelectorAll('path').length).toBe(3);
    expect(container.querySelectorAll('linearGradient').length).toBe(1);

    // Design mode (with onSelectNode) renders editable ArtworkNode tree
    const { container: designContainer } = render(
      createElement('svg', null, createElement(ArtworkSvgNodes, { artwork: art, onSelectNode: () => {} }))
    );
    expect(designContainer.querySelectorAll('linearGradient[gradientUnits="objectBoundingBox"]').length).toBe(1);
    expect(designContainer.querySelectorAll('path').length).toBe(3);
  });

  it('parses XML/DOCTYPE, nested groups, transforms, inline styles, polygons, polylines, lines, and arc paths', () => {
    const complexSvg = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 20 200 120" width="200" height="120">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff8800" />
      <stop offset="100%" stop-color="#cc4400" />
    </linearGradient>
  </defs>
  <g transform="translate(10 20)" opacity="0.9">
    <path d="M 20 30 A 25 25 0 0 1 70 30 L 45 95 Z" style="fill:url(#g1);stroke:#222222;stroke-width:2" />
    <polygon points="80,25 100,10 120,25" fill="#2e8b57" />
    <polyline points="80,50 95,60 110,50" fill="none" stroke="#111111" stroke-width="2" />
    <line x1="80" y1="70" x2="120" y2="70" stroke="#444444" stroke-width="3" />
    <circle cx="150" cy="50" r="15" fill="#ff0000" />
  </g>
</svg>`;

    const san = sanitizeSvgMarkup(complexSvg);
    expect(san.ok).toBe(true);
    if (!san.ok) return;

    const art = parseSvgToArtworkDocument(san.svg, 'Complex');
    expect(art.artboard).toEqual({ width: 200, height: 120 });
    expect(art.rootNodeIds.length).toBe(1);

    const { container } = render(createElement(ArtworkThumbnail, { artwork: art }));
    expect(container.querySelectorAll('linearGradient').length).toBe(1);
    expect(container.querySelectorAll('path').length).toBe(1);
    expect(container.querySelectorAll('polygon').length).toBe(1);
    expect(container.querySelectorAll('polyline').length).toBe(1);
    expect(container.querySelectorAll('line').length).toBe(1);
    expect(container.querySelectorAll('circle').length).toBe(1);

    const { container: designContainer } = render(
      createElement('svg', null, createElement(ArtworkSvgNodes, { artwork: art, onSelectNode: () => {} }))
    );
    expect(designContainer.querySelectorAll('linearGradient[gradientUnits="objectBoundingBox"]').length).toBe(1);
    expect(designContainer.querySelectorAll('path').length).toBe(2);
    expect(designContainer.querySelectorAll('polygon').length).toBe(1);
    expect(designContainer.querySelectorAll('line').length).toBe(1);
    expect(designContainer.querySelectorAll('ellipse').length).toBe(1);
  });

  it('scopes internal SVG IDs without collisions and recovers broken artworks from sourceSvg', () => {
    const san = sanitizeSvgMarkup(APPLE_LIKE_SVG);
    expect(san.ok).toBe(true);
    if (!san.ok) return;

    const scopedA = extractScopedSvgContent(san.svg, 'instA');
    const scopedB = extractScopedSvgContent(san.svg, 'instB');
    expect(scopedA?.innerHtml).toContain('id="instA_fruit"');
    expect(scopedA?.innerHtml).toContain('url(#instA_fruit)');
    expect(scopedB?.innerHtml).toContain('id="instB_fruit"');
    expect(scopedB?.innerHtml).toContain('url(#instB_fruit)');

    const full = parseSvgToArtworkDocument(san.svg, 'Apple');
    const broken = { ...full, rootNodeIds: [], nodes: {} };
    const recovered = recoverArtworkFromSourceSvg(broken);
    expect(recovered.id).toBe(full.id);
    expect(recovered.rootNodeIds.length).toBe(4);
  });

  it('rejects unsafe ENTITY declarations and strips scripts/event handlers', () => {
    const entitySvg = `<!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><svg><text>&xxe;</text></svg>`;
    expect(sanitizeSvgMarkup(entitySvg).ok).toBe(false);

    const xssSvg = `<svg viewBox="0 0 100 100"><script>alert(1)</script><rect x="0" y="0" width="50" height="50" onclick="alert(2)" fill="#ff0000"/></svg>`;
    const san = sanitizeSvgMarkup(xssSvg);
    expect(san.ok).toBe(true);
    if (san.ok) {
      expect(san.svg).not.toContain('<script');
      expect(san.svg).not.toContain('onclick');
    }
  });
});
