# Formulare

Paginile pot fi deschise direct în browser, fără instalare sau server.

## Structură

- `index.html`, `rmn/index.html`, `ct/index.html` și `rx/index.html`: conținutul paginilor.
- `assets/css/common.css`: culori și reguli de bază comune.
- `assets/css/form-components.css`: stiluri reutilizabile pentru câmpuri, întrebări și tabele.
- `assets/css/index.css`: stilurile listei de formulare.
- `assets/css/form.css`: aspectul comun al formularelor și regulile de tipărire.
- `assets/js/form-components.js`: funcții reutilizabile pentru întrebări, câmpuri de detalii și valori pentru tipărire.
- `assets/js/form-behavior.js`: comportamentul comun pentru validare, progres, semnătură și tipărire.
- `assets/js/form-rmn.js`, `assets/js/form-ct.js` și `assets/js/form-rx.js`: întrebările specifice fiecărui formular.

Pentru un formular nou, includeți `common.css`, apoi `form-components.css` și stilurile necesare. Încărcați `form-components.js` și `form-behavior.js` înaintea scriptului paginii; după generarea întrebărilor, apelați `window.initFormBehavior()`. Componentele sunt disponibile prin `window.FormComponents`. Textele transmise acestor funcții trebuie să provină din surse de încredere, deoarece sunt inserate ca HTML.
