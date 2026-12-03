// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { createNumberWorkshopProject } from '../../../domain/fixtures';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import { SceneCanvas } from '../SceneCanvas';
import { PropertiesPanel } from '../panels/PropertiesPanel';
import { MemoryBlobRepository } from '../../../adapters/storage/memoryRepo';
import { MediaRepository } from '../../../components/render/useMediaSource';
import type { SceneObject } from '../../../domain/models';

describe('Professional Inline Canvas Text Editing', () => {
  beforeEach(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as unknown as typeof ResizeObserver;
    }
    const doc = createNumberWorkshopProject();
    const sceneId = doc.sceneOrder[0]!;
    const textObj: Extract<SceneObject, { kind: 'text' }> = {
      id: 'obj_text_test' as SceneObject['id'],
      sceneId,
      name: 'Play Label',
      kind: 'text',
      text: 'Play',
      style: {
        fontFamily: 'Georgia, serif',
        fontSize: 42,
        fontWeight: 700,
        italic: true,
        underline: true,
        align: 'center',
        lineHeight: 1.3,
        letterSpacing: 2,
        direction: 'ltr',
      },
      appearance: {
        fills: [{ id: 'f1', paint: { kind: 'solid', color: '#FF5500', opacity: 1 }, enabled: true }],
        strokes: [],
        effects: [],
      },
      transform: {
        position: { x: 200, y: 200 },
        size: { width: 260, height: 90 },
        rotationDeg: 15,
        flipX: false,
        flipY: false,
        anchor: { x: 0.5, y: 0.5 },
      },
      opacity: 1,
      editorLocked: false,
      editorHidden: false,
      initiallyVisible: true,
    };
    useProjectStore.getState().openProject(doc);
    useProjectStore.getState().dispatch({ type: 'addSceneObject', sceneId, object: textObj });
    useEditorStore.getState().setActiveScene(sceneId);
    useEditorStore.getState().selectObjects([textObj.id]);
    useEditorStore.getState().setInlineTextDraft(null);
    useEditorStore.getState().setTimelinePlaying(false);
  });

  it('opens transparent inline editor preserving original typography, syncs live with Properties, and supports commit/undo/Escape', () => {
    const blobRepo = new MemoryBlobRepository();
    const { container } = render(
      <MediaRepository.Provider value={blobRepo}>
        <SceneCanvas />
        <PropertiesPanel />
      </MediaRepository.Provider>
    );

    const textGroup = Array.from(container.querySelectorAll('.cs-canvas-obj')).find((el) =>
      el.textContent?.includes('Play')
    )!;
    expect(textGroup).toBeDefined();

    // Double-click enters inline text editing mode
    fireEvent.doubleClick(textGroup);

    const editor = screen.getByLabelText('Edit text on canvas') as HTMLTextAreaElement;
    expect(editor).toHaveClass('cs-inline-text-editor__input');
    expect(editor.style.color).toBe('rgb(255, 85, 0)');
    expect(editor.style.fontSize).toBe('42px');
    expect(editor.style.fontWeight).toBe('700');
    expect(editor.style.fontStyle).toBe('italic');
    expect(editor.style.textDecoration).toBe('underline');
    expect(editor.style.letterSpacing).toBe('2px');
    expect(editor.style.textAlign).toBe('center');

    // Underlying SVG <text> is hidden while editing (only 1 version visible)
    expect(textGroup.querySelector('text')).toBeNull();

    // Live typing syncs immediately with Typography section in Properties panel
    fireEvent.change(editor, { target: { value: 'Play Now' } });
    const propText = screen.getByLabelText('Text content') as HTMLTextAreaElement;
    expect(propText.value).toBe('Play Now');

    // Escape cancels uncommitted changes
    fireEvent.keyDown(editor, { key: 'Escape' });
    fireEvent.blur(editor);
    expect(
      (useProjectStore.getState().document!.objects['obj_text_test' as SceneObject['id']] as Extract<SceneObject, { kind: 'text' }>).text
    ).toBe('Play');

    // Re-open, edit, and blur to commit
    const textGroupAfterCancel = Array.from(container.querySelectorAll('.cs-canvas-obj')).find((el) =>
      el.textContent?.includes('Play')
    )!;
    fireEvent.doubleClick(textGroupAfterCancel);
    const editor2 = screen.getByLabelText('Edit text on canvas') as HTMLTextAreaElement;
    fireEvent.change(editor2, { target: { value: 'Start Game' } });
    fireEvent.blur(editor2);

    expect(
      (useProjectStore.getState().document!.objects['obj_text_test' as SceneObject['id']] as Extract<SceneObject, { kind: 'text' }>).text
    ).toBe('Start Game');

    // Undo restores original text
    act(() => {
      useProjectStore.getState().undo();
    });
    expect(
      (useProjectStore.getState().document!.objects['obj_text_test' as SceneObject['id']] as Extract<SceneObject, { kind: 'text' }>).text
    ).toBe('Play');
  });
});
