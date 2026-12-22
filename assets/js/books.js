/* books.js — фильтр книг по языку и теме. Карточки и кнопки уже в HTML (scripts/build-pages.js). */
(function () {
    function start() {
        const bar = document.getElementById('books-filter');
        const cards = [...document.querySelectorAll('.book-card[data-lang]')];
        if (!bar || !cards.length) return;
        const state = { lang: '', topic: '' };
        const chips = f => [...bar.querySelectorAll('[data-f="' + f + '"] .bf-chip')];

        function apply() {
            const has = t => cards.some(c => (!state.lang || c.dataset.lang === state.lang) && (!t || c.dataset.topic === t));
            if (!has(state.topic)) state.topic = '';
            chips('topic').forEach(b => { b.disabled = !has(b.dataset.v); });
            for (const f of ['lang', 'topic']) chips(f).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === state[f])));
            cards.forEach(c => {
                c.hidden = !!((state.lang && c.dataset.lang !== state.lang) || (state.topic && c.dataset.topic !== state.topic));
            });
        }

        bar.addEventListener('click', e => {
            const b = e.target.closest('.bf-chip');
            if (!b) return;
            state[b.closest('[data-f]').dataset.f] = b.dataset.v;
            apply();
        });

        // Ссылка на книгу, которую скрыл фильтр: показать все книги, потом перейти к ней
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href^="#book-"]');
            const card = a && document.getElementById(a.getAttribute('href').slice(1));
            if (card && card.hidden) { state.lang = state.topic = ''; apply(); }
        });
        apply();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
