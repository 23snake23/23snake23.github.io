/* BlueSnake Network — reusable renderer for database-backed lists.
   EDIT: Add feed content in data/en-GB.js and use the matching data-feed-section key in HTML. */
(function () {
    'use strict';

    // 1. Select the current language database, falling back to English (Great Britain).
    const database = window.BlueSnakeData || {};
    const language = document.documentElement.lang || 'en-GB';
    const feed = database[language] || database['en-GB'];
    if (!feed) return;

    // 2. Render each section without interpreting feed text as HTML.
    document.querySelectorAll('[data-feed-section]').forEach((list) => {
        const sectionKey = list.dataset.feedSection;
        const items = feed[sectionKey];
        if (!Array.isArray(items)) return;

        list.replaceChildren();
        items.forEach((item) => {
            const listItem = document.createElement('li');
            if (item.href) {
                const link = document.createElement('a');
                link.href = item.href;
                link.textContent = item.text || 'Open project';
                listItem.append(link);
            } else {
                listItem.textContent = item.text || '';
            }
            list.append(listItem);
        });
    });
}());
