# Formulare

Paginile pot fi deschise direct în browser, fără instalare sau server.

## Structură

- `index.html` și `rmn/index.html`: conținutul paginilor.
- `assets/css/common.css`: culori și reguli de bază comune.
- `assets/css/form-components.css`: stiluri reutilizabile pentru câmpuri, întrebări și tabele.
- `assets/css/index.css` și `assets/css/form-rmn.css`: stiluri specifice paginilor.
- `assets/js/form-components.js`: funcții reutilizabile pentru întrebări, câmpuri de detalii și valori pentru tipărire.
- `assets/js/form-rmn.js`: datele și comportamentul formularului IRM.

Pentru un formular nou, includeți `common.css`, apoi `form-components.css` și stilurile specifice. Dacă folosiți componentele JavaScript, încărcați `form-components.js` înaintea scriptului paginii. Funcțiile sunt disponibile prin `window.FormComponents`. Textele transmise acestor funcții trebuie să provină din surse de încredere, deoarece sunt inserate ca HTML.
