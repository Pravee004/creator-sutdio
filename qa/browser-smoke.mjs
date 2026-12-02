import { verifyCountingLesson } from './counting-workflow.mjs';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import JSZip from 'jszip';

const scratch = await mkdtemp(join(tmpdir(), 'canopy-browser-'));
const downloads = join(scratch, 'downloads');
await mkdir(downloads);
const dist = resolve('dist');
const mediaTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.json': 'application/json',
};
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname,
    );
    const root = path.startsWith('/qa-output/') ? downloads : dist;
    const file = resolve(
      root,
      '.' + (root === downloads ? path.slice(10) : path),
    );
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403).end();
      return;
    }
    const target =
      root === dist && !extname(path) ? join(root, 'index.html') : file;
    res.setHeader(
      'content-type',
      mediaTypes[extname(target)] ?? 'application/octet-stream',
    );
    res.end(await readFile(target));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = 'http://127.0.0.1:' + server.address().port;
const profile = join(scratch, 'profile');
const chrome = spawn(
  process.env.CHROME_BIN ??
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  [
    '--headless',
    '--no-first-run',
    '--disable-extensions',
    '--disable-background-networking',
    '--autoplay-policy=no-user-gesture-required',
    '--remote-debugging-port=0',
    '--user-data-dir=' + profile,
    origin,
  ],
  { stdio: 'ignore' },
);
let socket;
const until = async (check, label, timeout = 12000) => {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await check();
    if (value) return value;
    await delay(75);
  }
  throw new Error('Timed out waiting for ' + label);
};
try {
  const port = await until(async () => {
    try {
      return (
        await readFile(join(profile, 'DevToolsActivePort'), 'utf8')
      ).split('\n')[0];
    } catch {
      return null;
    }
  }, 'Chrome');
  const pages = await (
    await fetch('http://127.0.0.1:' + port + '/json/list')
  ).json();
  socket = new WebSocket(
    pages.find(
      (p) => p.type === 'page' && p.url.startsWith(origin),
    ).webSocketDebuggerUrl,
  );
  await new Promise((r) => (socket.onopen = r));
  let id = 0;
  const requests = new Map();
  const errors = [];
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      requests.set(++id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  socket.onmessage = (e) => {
    const d = JSON.parse(e.data);
    if (d.method === 'Runtime.exceptionThrown')
      errors.push(d.params.exceptionDetails.exception?.description);
    if (d.method === 'Page.javascriptDialogOpening')
      void send('Page.handleJavaScriptDialog', { accept: true });
    const p = requests.get(d.id);
    if (!p) return;
    requests.delete(d.id);
    if (d.error) p.reject(Error(d.error.message));
    else p.resolve(d.result);
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Browser.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: downloads,
  });
  const evaluate = async (expression) => {
    const res = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails)
      throw Error(
        res.exceptionDetails.exception?.description ??
          res.exceptionDetails.text,
      );
    return res.result.value;
  };
  const wait = (expr) => until(() => evaluate('Boolean(' + expr + ')'), expr);
  const click = async (label) => {
    const expr =
      '[...document.querySelectorAll("button")].find(b=>!b.disabled&&(b.textContent.trim()===' +
      JSON.stringify(label) +
      '||b.getAttribute("aria-label")===' +
      JSON.stringify(label) +
      '))';
    await wait(expr);
    await evaluate(expr + '.click()');
  };
  const hit = async (selector, fx = 0.5, fy = 0.5) => {
    const pos = await evaluate(
      '(()=>{const b=document.querySelector(' +
        JSON.stringify(selector) +
        ').getBoundingClientRect();return {x:b.left+b.width*' +
        fx +
        ',y:b.top+b.height*' +
        fy +
        '}})()',
    );
    await send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      button: 'left',
      clickCount: 1,
      ...pos,
    });
    await send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      button: 'left',
      clickCount: 1,
      ...pos,
    });
  };
  const download = (extension) =>
    until(
      async () => (await readdir(downloads)).find((f) => f.endsWith(extension)),
      extension,
      60000,
    );
  const capture = async (name) => {
    const { data } = await send('Page.captureScreenshot');
    await writeFile(
      join('qa', 'screenshots', name + '.png'),
      Buffer.from(data, 'base64'),
    );
  };
  const captureSizes = async (prefix) => {
    for (const [width, height] of [
      [1024, 768],
      [1920, 1080],
      [1440, 900],
    ]) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await evaluate(
        'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))',
      );
      await capture(prefix + '-' + width);
    }
  };
  async function openPublishedLesson(folder) {
    const packageRoot = join(downloads, folder);
    await mkdir(packageRoot);
    const interactive =
      "[...document.querySelectorAll('.cs-modal .cs-list-item')].find(r=>r.innerText.includes('Interactive Lesson Package'))?.querySelector('button')";
    await wait(interactive + ' && !' + interactive + '.disabled');
    const existing = new Set(await readdir(downloads));
    await evaluate(interactive + '.click()');
    const zip = await JSZip.loadAsync(
      await readFile(
        join(
          downloads,
          await until(
            async () =>
              (await readdir(downloads)).find(
                (name) => name.endsWith('.zip') && !existing.has(name),
              ),
            'new lesson package',
          ),
        ),
      ),
    );
    for (const name of ['lesson.json', 'player.js', 'player.css', 'index.html'])
      await writeFile(
        join(packageRoot, name),
        await zip.file(name).async('nodebuffer'),
      );
    await mkdir(join(packageRoot, 'assets'), { recursive: true });
    for (const entry of Object.values(zip.files))
      if (/^assets\/[\w-]+$/.test(entry.name))
        await writeFile(
          join(packageRoot, entry.name),
          await entry.async('nodebuffer'),
        );
    await send('Page.navigate', {
      url: origin + '/qa-output/' + folder + '/index.html',
    });
  }
  if(process.env.CANOPY_QA_CASE !== 'counting') {
  await click('New Sample Copy');
  await wait("document.querySelector('.cs-timeline')");
  await click('Assets');
  await click('Create Sample Chime');
  const chime =
    "[...document.querySelectorAll('.cs-asset-card')].find(b=>b.innerText.includes('Chime'))";
  await wait(chime);
  await evaluate(chime + '.click()');
  await wait("document.querySelector('.cs-clip--audio')");
  await wait("document.body.innerText.includes('Saved locally')");
  await send('Page.reload');
  await wait("document.querySelector('.cs-clip--audio')");
  console.log(
    'PASS inserted audio on the timeline and reopened it from IndexedDB',
  );
  await click('Duplicate Find the Apple');
  await wait("document.body.innerText.includes('Find the Apple (Copy)')");
  await click('Undo');
  await wait("!document.body.innerText.includes('Find the Apple (Copy)')");
  await click('Redo');
  await wait("document.body.innerText.includes('Find the Apple (Copy)')");
  await click('Undo');
  console.log('PASS duplicated interactive scene, undo and redo');
  await captureSizes('scene');
  await hit('.cs-canvas-obj');
  await click('Design');
  await wait("document.querySelector('.cs-pose-strip')");
  await captureSizes('design');
  async function drawGesture(x1, y1, x2, y2) {
    const box = await evaluate(
      "(()=>{const r=document.querySelector('.cs-design-artboard svg').getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}})()",
    );
    const at = (x, y) => ({ x: box.x + x * box.w, y: box.y + y * box.h });
    await send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      button: 'left',
      buttons: 1,
      clickCount: 1,
      ...at(x1, y1),
    });
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      button: 'left',
      buttons: 1,
      ...at(x2, y2),
    });
    await send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      button: 'left',
      clickCount: 1,
      ...at(x2, y2),
    });
  }
  await click('Shape (U)');
  await drawGesture(0.08, 0.1, 0.32, 0.23);
  await wait("document.querySelector('.cs-design-panel [aria-label=W]')");
  assert(
    Number(
      await evaluate(
        "document.querySelector('.cs-design-panel [aria-label=W]').value",
      ),
    ) > 100,
  );
  await click('Text (T)');
  await drawGesture(0.1, 0.75, 0.8, 0.86);
  await wait(
    "document.activeElement.getAttribute('aria-label') === 'Artwork text'",
  );
  await send('Input.insertText', { text: 'Canopy QA' });
  await evaluate('document.activeElement.blur()');
  await wait(
    "document.querySelector('.cs-design-artboard svg').textContent.includes('Canopy QA')",
  );
  await click('Pen (P)');
  await drawGesture(0.1, 0.4, 0.1, 0.4);
  await drawGesture(0.25, 0.48, 0.29, 0.52);
  await drawGesture(0.12, 0.59, 0.12, 0.59);
  await hit('.cs-pen-surface circle[data-close=true]');
  await wait("document.querySelector('.cs-design-artboard path[d*=C][d*=Z]')");
  await click('Edit path points (A)');
  const curveSelector = '.cs-design-artboard path[d*=C][d*=Z]';
  const curveBefore = await evaluate(
    'document.querySelector(' +
      JSON.stringify(curveSelector) +
      ').getAttribute("d")',
  );
  const control = await evaluate(
    `(()=>{const r=document.querySelector('.cs-path-handles circle[data-index="1"][data-handle="control2"]').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
  );
  assert.equal(
    await evaluate(
      'document.elementFromPoint(' +
        control.x +
        ',' +
        control.y +
        ').outerHTML',
    ).then((s) => s.includes('data-handle="control2"')),
    true,
    await evaluate(
      'document.elementFromPoint(' +
        control.x +
        ',' +
        control.y +
        ').outerHTML',
    ),
  );
  await send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    button: 'left',
    buttons: 1,
    clickCount: 1,
    ...control,
  });
  await send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    buttons: 1,
    x: control.x + 20,
    y: control.y - 12,
  });
  await send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    button: 'left',
    clickCount: 1,
    x: control.x + 20,
    y: control.y - 12,
  });
  assert.deepEqual(errors, []);
  await wait(
    'document.querySelector(' +
      JSON.stringify(curveSelector) +
      ').getAttribute("d") !== ' +
      JSON.stringify(curveBefore),
  );
  await capture('design-pen-path');
  await click('Undo Draft');
  await wait(
    'document.querySelector(' +
      JSON.stringify(curveSelector) +
      ').getAttribute("d") === ' +
      JSON.stringify(curveBefore),
  );
  await click('Redo Draft');
  await click('Select (V)');
  await click('Layers');

  await evaluate(
    "document.querySelector('.cs-design-panel .cs-list-item').click()",
  );
  await click('Properties');
  await evaluate(
    `(()=>{const el=document.querySelector('select[aria-label="Fill type"]');el.value='linearGradient';el.dispatchEvent(new Event('change',{bubbles:true}));})()`,
  );
  await wait(
    "document.querySelector('.cs-design-artboard linearGradient')?.children.length === 2",
  );
  await click('Reverse gradient');
  await click('+ Pose');
  await wait("document.body.innerText.includes('Pose 4')");
  await click('Apply & Return');
  await wait("document.querySelector('.cs-timeline')");
  await wait("document.querySelector('.cs-canvas-svg linearGradient')");
  await click('Design');
  await wait("document.body.innerText.includes('Pose 4')");
  await click('Cancel');
  console.log(
    'PASS isolated character draft, copied pose and reopened applied asset',
  );
  await click('Export');
  await click('PNG');
  const png = await download('.png');
  await click('SVG');
  const svg = await download('.svg');
  assert((await readFile(join(downloads, svg), 'utf8')).includes('<svg'));
  assert.equal(
    (await readFile(join(downloads, png))).readUInt32BE(0),
    0x89504e47,
  );
  console.log('PASS exported SVG and PNG');
  await evaluate(
    "document.querySelector('.cs-modal input[type=checkbox]').click()",
  );
  await click('Record');
  const video = await download('.webm');
  const videoUrl = origin + '/qa-output/' + encodeURIComponent(video);
  const decoded = await evaluate(
    `(async()=>{const v=document.createElement('video');v.src=${JSON.stringify(videoUrl)};v.muted=true;await v.play();await new Promise(r=>v.requestVideoFrameCallback(r));v.playbackRate=8;await new Promise((resolve,reject)=>{v.onended=resolve;v.onerror=()=>reject(Error('Video playback failed'));});const result=[v.videoWidth,v.videoHeight,v.currentTime];v.pause();v.removeAttribute('src');v.load();return result})()`,
  );
  assert.deepEqual(decoded.slice(0,2), [1920, 1080]);
  assert(Math.abs(decoded[2]-14)<0.6,'expected full 14-second video, decoded '+decoded[2]+' s');
  const audioCheck = await evaluate(`(async()=>{
    const audio=new AudioContext();
    try {
      const data=await (await fetch(${JSON.stringify(videoUrl)})).arrayBuffer();
      const buffer=await audio.decodeAudioData(data);const channel=buffer.getChannelData(0);
      let peak=0;for(const sample of channel)peak=Math.max(peak,Math.abs(sample));
      return {duration:buffer.duration,peak};
    } finally {await audio.close();}
  })()`);
  assert(audioCheck.peak>0.001,'exported chime must be audible');
  assert(Math.abs(audioCheck.duration-14)<0.6,'expected a 14 s linearized lesson, got '+audioCheck.duration+' s');
  console.log('PASS decoded 1920 × 1080 WebM with audible audio and 14-second scene order');
  await openPublishedLesson('sample');
  await wait("document.body.innerText.includes('waitingForActivity')");
  assert((await evaluate('document.body.innerText')).includes('Scene 6.0s'));
  await hit('[aria-label="Banana"]');
  await wait("document.body.innerText.includes('Score: 0')");
  await hit('[aria-label="Apple"]');
  await wait("document.body.innerText.includes('Score: 10')");
  await hit('[aria-label="Apple"]');
  await wait("document.body.innerText.includes('Final Score: 10')");
  await click('Restart');
  await wait("document.body.innerText.includes('Score: 0')");
  console.log(
    'PASS hosted lesson blocks, retries, awards once, advances and restarts',
  );
  }
  await verifyCountingLesson({
    origin,
    send,
    evaluate,
    wait,
    click,
    hit,
    capture,
    openPublishedLesson,
  });
  assert.deepEqual(errors, []);
  console.log('PASS no uncaught browser exceptions');
} finally {
  socket?.close();
  chrome.kill();
  server.close();
}
