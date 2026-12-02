import assert from 'node:assert/strict';

export async function verifyCountingLesson({
  origin,
  send,
  evaluate,
  wait,
  click,
  hit,
  capture,
  openPublishedLesson,
}) {
  const act = async (expression) => {
    await wait(expression);
    await evaluate(expression + '.click()');
  };
  const labeled = (text) =>
    '[...document.querySelectorAll("button")].find(b=>b.innerText.trim().startsWith(' +
    JSON.stringify(text) +
    '))';
  const asset = (name) =>
    act(
      '[...document.querySelectorAll(".cs-asset-card")].find(b=>b.querySelector(".cs-asset-card__name").textContent===' +
        JSON.stringify(name) +
        ')',
    );
  const field = async (label, value) => {
    const selector = '[aria-label="' + label + '"]';
    await wait('document.querySelector(' + JSON.stringify(selector) + ')');
    await evaluate(
      `(()=>{const input=document.querySelector(${JSON.stringify(selector)});input.focus();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    );
    await evaluate('document.activeElement.blur()');
  };
  const selectByText = async (label, text) => {
    const q = 'select[aria-label="' + label + '"]';
    await evaluate(
      `(()=>{const el=document.querySelector(${JSON.stringify(q)});el.value=[...el.options].find(o=>o.textContent===${JSON.stringify(text)}).value;el.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
  };
  async function scrub(seconds){
    const point=await evaluate(`(()=>{const ruler=document.querySelector('.cs-timeline__ruler');const ticks=ruler.querySelectorAll('.cs-timeline__tick');
      const scale=parseFloat(ticks[1].style.left)-parseFloat(ticks[0].style.left);const r=ruler.getBoundingClientRect();return {x:r.x+${seconds}*scale,y:r.top+r.height/2};})()`);
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',buttons:1,clickCount:1,...point});
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...point});
  }
  await send('Page.navigate', { url: origin });
  await field('New lesson title', 'Audit — Count the Apples');
  await click('Create Lesson');
  await wait("document.querySelector('.cs-timeline')");
  await click('Props');
  await click('Fixed');
  await click('Assets');
  await asset('Sunny Farm');
  await click('Text (T)');
  const stage = await evaluate("(()=>{const r=document.querySelector('.cs-canvas-artboard-wrap > svg').getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}})()");
  const start={x:stage.x+stage.w*.27,y:stage.y+stage.h*.08},end={x:stage.x+stage.w*.71,y:stage.y+stage.h*.23};
  await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',buttons:1,clickCount:1,...start});
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',button:'left',buttons:1,...end});
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...end});
  await wait("document.activeElement.getAttribute('aria-label')==='Edit text on canvas'");
  await send('Input.insertText',{text:'Count the apples'});
  await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter'});
  await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter'});
  await wait("document.querySelector('.cs-canvas-svg').textContent.includes('Count the apples')");
  await click('Add appearance action');await click('Add Color');
  await field('Target color hex','125482');
  await wait(`document.querySelector('.cs-canvas-svg text[fill="#125482"]')`);
  await click('Fade');await scrub(1);
  await wait(`[...document.querySelectorAll('.cs-canvas-svg text')].some(t=>t.getAttribute('fill')!=='#125482'&&t.getAttribute('fill')!=='#1E293B')`);
  await scrub(0);await click('Back');await click('Add appearance action');await click('Add Text');
  await evaluate(`document.querySelector('[aria-label="Replacement text"]').select()`);
  await send('Input.insertText',{text:'Count the apples together'});await evaluate('document.activeElement.blur()');
  await wait(`document.querySelector('[aria-label="Replacement text"]').defaultValue==='Count the apples together'`);
  await click('Type on');await click('Preview action on canvas');
  await wait("document.querySelector('.cs-canvas-svg').textContent.includes('Count the apples together')").catch(async e=>{console.log(await evaluate("({time:document.querySelector('.cs-timeline__toolbar').innerText,canvas:document.querySelector('.cs-canvas-svg').textContent,props:document.querySelector('.cs-left-panel').innerText})"));throw e;});
  await hit('.cs-timeline__ruler',0,.5);
  await click('Assets');
  for(const [name,fill] of [['Marker one.png','#f59e0b'],['Marker two.png','#22c55e']]) {
    await evaluate(`(async()=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=24;
      const ctx=canvas.getContext('2d');ctx.fillStyle=${JSON.stringify(fill)};ctx.fillRect(0,0,24,24);
      const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));const dt=new DataTransfer();
      dt.items.add(new File([blob],${JSON.stringify(name)},{type:'image/png'}));
      const input=document.querySelector('input[type=file]');input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
    await wait(`[...document.querySelectorAll('.cs-asset-card')].some(b=>b.innerText.includes(${JSON.stringify(name)}))`);
  }
  await asset('Marker one.png');await field('X','90');await field('Y','85');await field('W','48');await field('H','48');
  await click('Add appearance action');await click('Add Image');await click('Marker two.png');
  await wait(`document.querySelector('.cs-image-choices__item[aria-pressed=true]')?.textContent==='Marker two.png'`);
  async function greenPixel(scope){
    return evaluate(`(async()=>{const el=document.querySelector(${JSON.stringify(scope)}+' image');if(!el)return false;
      const img=new Image();img.src=el.getAttribute('href');await img.decode();
      const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,1,1);
      const p=ctx.getImageData(0,0,1,1).data;return p[0]===34&&p[1]===197&&p[2]===94;})()`);
  }
  await wait("document.querySelector('.cs-canvas-svg image')");assert(await greenPixel('.cs-canvas-svg'));
  await click('Crossfade');await scrub(1);
  await wait(`document.querySelectorAll('.cs-canvas-svg [data-transition=crossfade] image').length===2 && Math.abs(Number(document.querySelector('.cs-canvas-svg [data-transition=crossfade] > g:last-child').getAttribute('opacity'))-0.5)<0.03`);
  await capture('appearance-image-crossfade');await scrub(0);
  console.log('PASS appearance color, type-on text and image replacement from real imported PNG files');
  await click('Assets');
  await asset('Ruby the Hen');
  await click('Add motion action');
  await capture('motion-presets');
  await click('Add Bounce');
  await wait(`document.querySelector('[aria-label="Edit Bounce timing"]')`);
  await evaluate(
    `document.querySelector('[aria-label="Edit Bounce timing"]').focus()`,
  );
  await send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key: 'ArrowRight',
    code: 'ArrowRight',
  });
  await send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key: 'ArrowRight',
    code: 'ArrowRight',
  });
  await wait(`document.querySelector('[aria-label="Start"]').value === '50'`);
  await click('Undo');
  await wait(`document.querySelector('[aria-label="Start"]').value === '0'`);
  await click('Preview action on canvas');
  await wait(
    "document.querySelector('.cs-action-audition')?.getAttribute('aria-pressed') === 'true'",
  );
  await wait(
    "document.querySelector('.cs-action-audition')?.getAttribute('aria-pressed') === 'false'",
  );
  await wait(
    "document.querySelector('.cs-timeline__toolbar').textContent.includes('2.00s /')",
  );
  await capture('motion-inspector');
  await hit('.cs-timeline__ruler', 0, 0.5);
  await click('Back');
  await click('Create Pose Animation');
  await field('Animation name', 'Look around');
  await selectByText('Append pose', 'Clap');
  await click('Move frame earlier');
  await evaluate(
    `document.querySelector('[aria-label="Sequence speed"] [role=radio]:last-child').click()`,
  );
  await click('Play sequence preview');
  await wait("document.querySelector('.cs-pose-sequence__monitor')?.dataset.frame==='3'");
  await click('Pause sequence preview');
  await capture('pose-sequence');
  await click('Save sequence');
  await click('Look around');
  await wait(`document.querySelector('[aria-label="Frame 2 Clap"]')`);
  await click('Cancel sequence edit');
  await click('Assign Look around animation');
  await wait(`document.querySelector('[aria-label="Assigned animation"]').selectedOptions[0].text === 'Look around'`);
  await click('Preview action on canvas');
  await wait(`document.querySelector('.cs-canvas-svg svg[aria-label="Ruby the Hen · Speak"]')`);
  await wait(`document.querySelector('.cs-action-audition')?.getAttribute('aria-pressed') === 'false'`);
  await click('Back');
  await send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key: 'k',
    code: 'KeyK',
    modifiers: 2,
  });
  await send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key: 'k',
    code: 'KeyK',
    modifiers: 2,
  });
  await wait(
    "document.activeElement.getAttribute('aria-label')==='Search studio commands'",
  );
  await send('Input.insertText', { text: 'motion path' });
  await wait(
    "document.querySelector('[role=option]')?.textContent.includes('Add Path')",
  );
  await capture('command-search');
  await send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key: 'Enter',
    code: 'Enter',
  });
  await send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key: 'Enter',
    code: 'Enter',
  });
  await wait("document.querySelector('.cs-motion-path')");
  const guide = (documentSelector) =>
    'document.querySelector(' + JSON.stringify(documentSelector) + ')';
  const pathSelector = guide('.cs-motion-path');
  const previousPath = await evaluate(pathSelector + '.getAttribute("d")');
  const handle = await evaluate(
    `(()=>{const r=document.querySelector('[aria-label="Motion path controls"] [data-handle="control"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`,
  );
  await send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    button: 'left',
    buttons: 1,
    clickCount: 1,
    ...handle,
  });
  await send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    buttons: 1,
    x: handle.x + 18,
    y: handle.y - 15,
  });
  await send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    button: 'left',
    clickCount: 1,
    x: handle.x + 18,
    y: handle.y - 15,
  });
  await wait(
    pathSelector + '.getAttribute("d") !== ' + JSON.stringify(previousPath),
  );
  await capture('motion-path');
  await click('Back');
  await click('Add appearance action');
  await click('Add Pose');
  await click('Clap');
  await field('Start','2500');await field('End','3500');await click('Crossfade');
  await scrub(3);await wait(`document.querySelector('.cs-canvas-svg [data-transition=crossfade] svg[aria-label="Ruby the Hen · Clap"]')`);
  await scrub(0);
  await wait(
    `[...document.querySelectorAll('.cs-pose-sequence__frame')].some(b=>b.innerText==='Clap' && b.getAttribute('aria-pressed')==='true')`,
  );

  await click('Back');
  await click('Add appearance action');await click('Add Show');
  for(const transition of ['Cut','Fade','Scale','Pop','Slide']) {
    await click(transition);await scrub(.8);
    await wait(`[...document.querySelectorAll('.cs-preset-picker__tile[aria-pressed=true]')].some(b=>b.innerText===${JSON.stringify(transition)})`);
  }
  await click('Slide');
  await evaluate(`[...document.querySelectorAll('[aria-label="Slide direction"] button')].find(b=>b.textContent==='Right').click()`);
  await click('Preview action on canvas');
  await wait("document.querySelector('.cs-action-audition')?.getAttribute('aria-pressed')==='true'");
  await click('Stop action preview');await click('Delete action');
  await click('Add appearance action');await click('Add Hide');
  for(const transition of ['Cut','Slide','Pop','Scale','Fade']) {
    await click(transition);await scrub(.8);
    await wait(`[...document.querySelectorAll('.cs-preset-picker__tile[aria-pressed=true]')].some(b=>b.innerText===${JSON.stringify(transition)})`);
  }
  await click('Preview action on canvas');await wait(`!document.querySelector('.cs-canvas-svg svg[aria-label^="Ruby the Hen"]')`);
  await click('Delete action');
  await click('Add appearance action');await click('Add Opacity');await field('Target opacity value','42');
  await click('Preview action on canvas');await wait(`[...document.querySelectorAll('.cs-canvas-obj')].some(el=>Math.abs(Number(el.getAttribute('opacity'))-0.42)<0.0001)`);
  await scrub(1);await click('Add opacity keyframe');
  await field('Opacity key value','18');await selectByText('Key interpolation','Hold');
  await scrub(1.5);await wait(`[...document.querySelectorAll('.cs-canvas-obj')].some(el=>Number(el.getAttribute('opacity'))===0.18)`);
  await click('Seek opacity key at 1000 ms');await wait(`document.querySelector('[aria-label="Opacity key time"]').value==='1000'`);
  await capture('opacity-keyframes');
  await click('Back');
  await click('Add appearance action');await click('Add Highlight');
  await hit('.cs-timeline__ruler',0,.5);
  for(const [label,style] of [['Glow','glow'],['Pulse','pulse'],['Spotlight','spotlight'],['Box','box'],['Circle','circle'],['Tint','fill'],['Outline','outline'],['Underline','underline']]){
    await click(label);await wait(`document.querySelector('.cs-canvas-svg [data-highlight="${style}"]')`);
  }
  await field('Width','9');await field('Intensity value','62');await field('Color hex','#19B1AB');
  await wait(`document.querySelector('.cs-canvas-svg [data-highlight="underline"][stroke="#19B1AB"][stroke-width="9"]')`);
  await capture('appearance-highlight');
  console.log('PASS live sequence transport, assigned animation, appearance transitions, opacity and eight highlight styles');
  for (let i = 1; i <= 3; i++) {
    await click('Assets');
    await asset('Apple');
    await field('Object name', 'Apple ' + i);
    await field('X', String(30 + i * 13));
    await field('Y', '55');
  }
  await click('Data');
  await click('Score Preset');
  await field('Initial Score', '5');
  await click('Undo');
  await wait(
    `document.querySelector('[aria-label="Initial Score"]').value === '0'`,
  );
  await act(labeled('Lists'));
  await field('New list name', 'Words');
  await click('Create list');
  await evaluate("document.querySelector('.cs-data-list summary').click()");
  await field('New item for Words', 'apple');
  await click('Append to Words');
  await wait(
    "document.querySelector('.cs-data-list__values').innerText.includes('apple')",
  );
  await click('Display');
  await field('X', '4');
  await field('Y', '5');
  await click('Assets');
  await click('Create Sample Chime');
  await asset('Success Chime (Mock)');
  await click('Activities');
  await act(labeled('Counting'));
  for (let i = 1; i <= 3; i++)
    await selectByText('Add countable object', 'Apple ' + i);
  await click('Activation time');
  await field('Clip start', '6');
  await click('Submit Button');
  await act(labeled('Correct'));
  await click('Add feedback action');
  await click('+ Score +10');
  await click('Add feedback action');
  await click('+ Highlight');
  await act(labeled('Incorrect'));
  await click('Add feedback action');
  await click('+ Shake Wrong');
  await wait("document.body.innerText.includes('Saved locally')");
  await send('Page.reload');
  await wait("document.querySelector('.cs-canvas-svg')");
  await click('Data');
  await act(labeled('Lists'));
  await evaluate("document.querySelector('.cs-data-list summary').click()");
  await wait(
    "document.querySelector('.cs-data-list__values').innerText.includes('apple')",
  );
  await click('Preview');
  await verifyResponses('authored-counting-feedback');
  async function verifyResponses(screenshot) {
    await wait("document.querySelector('.cs-player__svg')");
    await wait(`document.querySelector('.cs-player__svg [data-highlight="underline"]')`);
    await wait(`document.querySelector('.cs-player__svg svg[aria-label="Ruby the Hen · Speak"]')`);
    await wait(`document.querySelector('.cs-player__svg [data-highlight="underline"][stroke="#19B1AB"][opacity="0.62"]')`);
    await wait(
      "document.querySelector('.cs-player__status')?.innerText.includes('waitingForActivity')",
    );
    await wait(`document.querySelector('.cs-player__svg text[fill="#125482"]')?.textContent==='Count the apples together'`);
    assert(await greenPixel('.cs-player__svg'));
    await wait(`Math.abs(Number(document.querySelector('.cs-player__svg [aria-label="Ruby the Hen"]').getAttribute('opacity'))-0.42)<0.0001`);
    assert(
      (
        await evaluate("document.querySelector('.cs-player__time').textContent")
      ).includes('6.0s'),
    );
    await hit('[aria-label="Apple 1"]');
    await click('Check answer');
    await wait(
      "document.querySelector('.cs-player__svg').textContent.includes('Score: 0')",
    );
    await wait(
      "document.querySelector('.cs-activity-hud')?.textContent.includes('Count 0')",
    );
    for (let i = 1; i <= 3; i++) await hit('[aria-label="Apple ' + i + '"]');
    await click('Check answer');
    await wait(
      "document.querySelector('.cs-player__svg').textContent.includes('Score: 10')",
    );
    await capture(screenshot);
    await wait("document.querySelector('.cs-player__ended')");
    await click('Restart');
    await wait(
      "document.querySelector('.cs-player__svg').textContent.includes('Score: 0')",
    );
  }
  await click('Close dialog');
  await wait("!document.querySelector('.cs-player')");
  await click('Export');
  await openPublishedLesson('counting');
  await verifyResponses('published-counting-feedback');
  console.log(
    'PASS published counting lesson matches preview activation, retry, score, completion and restart',
  );
  console.log(
    'PASS authored a 10-second counting lesson, motion, timed audio, three countable objects, feedback, score, retry and restart through the editor',
  );
}
