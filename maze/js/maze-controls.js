/* Shared keyboard and button state for the maze, independent of the renderer. */
(function (root) {
    'use strict';
    const movement = new Map([
        ['ArrowLeft', 37], ['ArrowUp', 38], ['ArrowRight', 39], ['ArrowDown', 40],
        ['KeyI', 73], ['KeyK', 75], ['KeyJ', 74], ['KeyL', 76], ['KeyU', 85], ['KeyO', 79]
    ]);

    function bind(canvas, win, actions) {
        const pressed = Object.create(null);
        function clear() {
            for (const key of Object.keys(pressed)) delete pressed[key];
        }
        canvas.addEventListener('keydown', function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const code = movement.get(event.code);
            if (code !== undefined) {
                event.preventDefault();
                pressed[code] = true;
            } else if (!event.repeat && (event.code === 'KeyV' || event.code === 'KeyC')) {
                event.preventDefault();
                actions[event.code === 'KeyV' ? 'camera' : 'goal']();
            }
        });
        canvas.addEventListener('keyup', function (event) {
            delete pressed[movement.get(event.code)];
        });
        canvas.addEventListener('blur', clear);
        win.addEventListener('blur', clear);
        return pressed;
    }

    if (typeof module === 'object' && module.exports) module.exports = bind;
    else root.bindMazeControls = bind;
}(globalThis));

