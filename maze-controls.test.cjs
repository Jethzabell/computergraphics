const assert = require('node:assert/strict');
const test = require('node:test');
const bind = require('./maze/js/maze-controls.js');

function emit(target, type, fields) {
    const event = Object.assign(new Event(type, { cancelable: true }), fields);
    target.dispatchEvent(event);
    return event;
}

test('movement keys work only in canvas and recover from lost focus', () => {
    const canvas = new EventTarget();
    const win = new EventTarget();
    const pressed = bind(canvas, win, {});
    emit(win, 'keydown', { code: 'ArrowUp' });
    assert.equal(pressed[38], undefined);
    assert.equal(emit(canvas, 'keydown', { code: 'ArrowUp' }).defaultPrevented, true);
    assert.equal(pressed[38], true);
    emit(canvas, 'keyup', { code: 'ArrowUp' });
    assert.equal(pressed[38], undefined);
    emit(canvas, 'keydown', { code: 'ArrowLeft' });
    emit(canvas, 'blur');
    assert.equal(pressed[37], undefined);
    emit(canvas, 'keydown', { code: 'KeyI' });
    emit(win, 'blur');
    assert.equal(pressed[73], undefined);
});

test('one-shot shortcuts ignore repeat, modifiers and unrelated keys', () => {
    const canvas = new EventTarget();
    const calls = [];
    bind(canvas, new EventTarget(), { camera: () => calls.push('camera'), goal: () => calls.push('goal') });
    emit(canvas, 'keydown', { code: 'KeyV' });
    emit(canvas, 'keydown', { code: 'KeyV', repeat: true });
    emit(canvas, 'keydown', { code: 'KeyC', ctrlKey: true });
    assert.equal(emit(canvas, 'keydown', { code: 'Tab' }).defaultPrevented, false);
    emit(canvas, 'keydown', { code: 'KeyC' });
    assert.deepEqual(calls, ['camera', 'goal']);
});

