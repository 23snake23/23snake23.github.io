/* BlueSnake Network — shared accessibility controls.
   EDIT: Add a mode to MODES and define its matching CSS class in assets/css/site.css. */
(function () {
    'use strict';

    // 1. Shared page elements
    const getById = (id) => document.getElementById(id);
    const body = document.body;
    const menuButton = getById('accessibility-menu-toggle');
    const panel = getById('accessibility-panel');

    // 2. Available accessibility modes: button, body class, storage key, values and labels.
    const MODES = [
        ['contrast-toggle', 'high-contrast', 'contrastMode', 'high', 'normal', 'Enable high contrast', 'Disable high contrast'],
        ['large-text-toggle', 'large-text', 'largeTextMode', 'large', 'normal', 'Enable larger text', 'Disable larger text'],
        ['dyslexia-toggle', 'dyslexia-friendly', 'dyslexiaMode', 'enabled', 'disabled', 'Enable dyslexia-friendly text', 'Disable dyslexia-friendly text']
    ];

    // 3. Storage helpers fail safely if browser storage is unavailable.
    function readPreference(key) {
        try { return localStorage.getItem(key); }
        catch (error) { return null; }
    }

    function writePreference(key, value) {
        try { localStorage.setItem(key, value); }
        catch (error) { /* Keep the current-page setting even when storage is blocked. */ }
    }

    // 4. Apply a mode, update accessible state, and persist the preference.
    function setMode(mode, enabled) {
        const [buttonId, className, storageKey, onValue, offValue, enableLabel, disableLabel] = mode;
        const button = getById(buttonId);
        body.classList.toggle(className, enabled);

        if (button) {
            button.setAttribute('aria-pressed', String(enabled));
            button.textContent = enabled ? disableLabel : enableLabel;
        }

        writePreference(storageKey, enabled ? onValue : offValue);
    }

    // 5. Restore saved preferences and attach each mode's button handler.
    MODES.forEach((mode) => {
        setMode(mode, readPreference(mode[2]) === mode[3]);
        const button = getById(mode[0]);
        if (button) {
            button.addEventListener('click', () => {
                setMode(mode, !body.classList.contains(mode[1]));
            });
        }
    });

    // 6. Toggle the menu and support Escape to close it.
    if (menuButton && panel) {
        menuButton.addEventListener('click', () => {
            const shouldOpen = panel.hidden;
            panel.hidden = !shouldOpen;
            menuButton.setAttribute('aria-expanded', String(shouldOpen));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !panel.hidden) {
                panel.hidden = true;
                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.focus();
            }
        });
    }
}());
