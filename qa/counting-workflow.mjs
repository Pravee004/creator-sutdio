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
  await capture('pose-sequence');
  await click('Save sequence');
  await click('Look around');
  await wait(`document.querySelector('[aria-label="Frame 2 Clap"]')`);
  await click('Cancel sequence edit');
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
  await wait(
    `[...document.querySelectorAll('.cs-pose-sequence__frame')].some(b=>b.innerText==='Clap' && b.getAttribute('aria-pressed')==='true')`,
  );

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
    await wait("document.querySelector('.cs-player__svg')?.textContent.includes('Count the apples')");
    await wait(
      "document.querySelector('.cs-player__status')?.innerText.includes('waitingForActivity')",
    );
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
