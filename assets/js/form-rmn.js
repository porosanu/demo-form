(() => {
    const {detailField, question, prepareField} = window.FormComponents;
    const medical = [
      ['operatii','Ați suferit intervenții chirurgicale sau alte operații (artroscopie, endoscopie etc.)?','operations'],
      ['imagistica','Ați efectuat și alte investigații imagistice?','imaging'],
      ['probleme-rmn','Ați avut probleme legate de un examen RMN anterior?','required'],
      ['traumatism-ocular','Ați avut un traumatism ocular, în special cu obiecte sau fragmente metalice?','required'],
      ['ranire-metal','Ați fost rănit(ă) vreodată de un obiect metalic (alice, glonț, șpan etc.)?','optional'],
      ['tratament','Faceți vreun tratament medicamentos în prezent?','required'],
      ['alergii-medicamente','Sunteți alergic(ă) la vreun medicament?','required'],
      ['alergii-respiratorii','Aveți antecedente de astm bronșic, reacții alergice, boli respiratorii sau reacții la substanțe de contrast utilizate la RMN, CT, urografie, colangiocolecistografie etc.?','required'],
      ['boli','Suferiți sau ați suferit de afecțiuni renale, insuficiență renală, transplant renal, boli hepatice, hipertensiune arterială, comițialitate sau boli ale sângelui?','required']
    ];
    const female = [
      ['postmenopauza','Sunteți în postmenopauză?','optional'],
      ['sarcina','Sunteți gravidă sau aveți întârzieri ale ciclului menstrual?','optional'],
      ['hormonal','Primiți tratament contraceptiv sau alte tratamente hormonale?','optional'],
      ['fertilitate','Faceți vreun tratament pentru fertilitate?','optional'],
      ['alaptare','Alăptați?','optional']
    ];
    const devices = [
      ['intracranian','Clipuri / cipuri intracraniene'],['pacemaker','Pacemaker cardiac'],['defibrilator','Defibrilator cardioverter'],
      ['electronic','Dispozitive pentru implanturi electronice'],['magnetic','Dispozitive cu activare magnetică'],['neurostimulator','Neurostimulatori'],
      ['electrozi','Electrozi sau cabluri'],['osteosinteza','Materiale de osteosinteză (tije, șuruburi, plăci etc.)'],['cohlear','Implanturi cohleare'],
      ['pompe','Pompe de insulină sau de medicamente'],['proteze','Proteze (șold, genunchi, membre, ochi)'],['valve','Proteze valvulare cardiace'],
      ['stent','Stenturi metalice, filtre venoase, antene'],['sunt','Șunt spinal sau intraventricular'],['cateter','Cateter metalic'],
      ['radioactiv','Implanturi radioactive'],['plasturi','Plasturi medicalizați (nicotină, nitroglicerină etc.)'],['diu','Dispozitiv intrauterin sau pesar'],
      ['dentare','Proteze dentare'],['tatuaje','Tatuaje sau machiaj permanent'],['piercing','Body piercing'],['auditiv','Aparat auditiv'],
      ['alte-implanturi','Alte implanturi (mamare, peniene etc.)'],['respirator','Probleme respiratorii sau motorii'],['claustrofobie','Claustrofobie']
    ];
    const consent = [
      ['acord-investigatie','Sunteți de acord cu efectuarea investigației?',true],
      ['acord-iv','Sunteți de acord cu administrarea intravenoasă a substanței de contrast, dacă este cazul?',false],
      ['apartinatori','Doriți ca aparținătorii să fie informați despre starea dumneavoastră de sănătate?',true]
    ];
    document.getElementById('medical-questions').innerHTML = medical.map(item => question(item)).join('');
    document.getElementById('female-questions').innerHTML = female.map(item => question(item, false)).join('');
    document.getElementById('device-questions').innerHTML = devices.map(([id,title]) => question([id,title,'optional'])).join('');
    document.getElementById('additional-question').innerHTML = question(['alte-informatii','Există alte informații pe care trebuie să ni le aduceți la cunoștință?','required']);
    document.getElementById('consent-questions').innerHTML = consent.map(([id,title,required]) => question([id,title,null],required)).join('');

    const form = document.getElementById('form');
    const contrastInfo = document.getElementById('contrast-info');
    document.getElementById('contrast-understood').addEventListener('click', () => {
      contrastInfo.open = false;
      contrastInfo.querySelector('summary').focus();
    });
    const sections = [...form.querySelectorAll('section.card')];
    const attemptedSections = new Set();
    function setSectionCollapsed(section, collapsed) {
      const toggle = section.querySelector('.section-toggle');
      if (!toggle) return;
      const focusInside = section.contains(document.activeElement) && document.activeElement !== toggle;
      const focusToggle = document.activeElement === toggle;
      section.classList.toggle('is-collapsed', collapsed);
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.textContent = collapsed ? 'Extinde' : 'Restrânge';
      if (collapsed && focusInside) toggle.focus({preventScroll:true});
      if (!collapsed && focusToggle) {
        const content = section.querySelector('.section-content');
        content.tabIndex = -1;
        content.focus({preventScroll:true});
      }
    }
    form.addEventListener('click', event => {
      const toggle = event.target.closest('.section-toggle');
      if (toggle) {
        const section = toggle.closest('section.card');
        setSectionCollapsed(section, false);
      }
      const validate = event.target.closest('.section-validate');
      if (validate) {
        const section = validate.closest('section.card');
        attemptedSections.add(section);
        refresh();
        const invalid = invalidSectionInput(section);
        const status = section.querySelector('.section-status');
        if (invalid) {
          if (invalid.closest('#his-fields')) {
            status.textContent = 'Datele din HIS sunt incorecte. Vă rugăm să anunțați personalul medical.';
            invalid.closest('.field').scrollIntoView({behavior:'smooth',block:'center'});
          } else {
            status.textContent = 'Completați câmpurile obligatorii și corectați datele marcate.';
            invalid.focus();
            invalid.reportValidity();
          }
        } else {
          status.textContent = '';
          setSectionCollapsed(section, true);
          const next = section.nextElementSibling;
          if (next && next.matches('section.card')) next.scrollIntoView({behavior:'instant',block:'start'});
        }
      }
    });
    document.querySelector('.nav-card').addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link) {
        const section = document.getElementById(link.getAttribute('href').slice(1));
        if (section) setSectionCollapsed(section, false);
      }
    });
    form.querySelectorAll('.field').forEach(prepareField);
    let entryId = 0;
    form.addEventListener('click', event => {
      const add = event.target.closest('[data-add]');
      const remove = event.target.closest('.remove-entry');
      if (add) {
        const type = add.dataset.add;
        const table = add.parentElement.querySelector('.entry-table');
        const id = `${type}-rand-${++entryId}`;
        const row = document.createElement('tr');
        if (type === 'operatii') {
          row.innerHTML = `<td data-label="Data intervenției">${detailField(id+'-data','Data intervenției',false,'date')}</td><td data-label="Tipul intervenției">${detailField(id+'-tip','Tipul intervenției')}</td>`;
        } else {
          row.innerHTML = `<td data-label="Tip investigație"><div class="field"><div class="field-label"><label for="${id}-tip">Tip investigație</label><span class="valid-mark">✓ Completat</span></div><select id="${id}-tip" name="${id}-tip"><option value="">Selectați</option><option>RMN</option><option>CT</option><option>Radiologie</option><option>Ecografie</option><option>Medicină nucleară</option></select></div></td><td data-label="Segment examinat">${detailField(id+'-segment','Segment examinat')}</td><td data-label="Data">${detailField(id+'-data','Data',false,'date')}</td><td data-label="În acest centru"><label class="center-choice"><input type="checkbox" name="${id}-centru"> În acest centru</label><span class="print-check">Nu</span></td>`;
        }
        row.insertAdjacentHTML('beforeend',`<td class="entry-actions"><button type="button" class="table-button remove-entry" aria-label="Șterge ${type === 'operatii' ? 'intervenția' : 'investigația'}">✕</button></td>`);
        row.querySelectorAll('.field').forEach(prepareField);
        table.tBodies[0].appendChild(row);
        table.querySelector('.empty-row').hidden = true;
        refresh();
        row.querySelector('input, select').focus();
      } else if (remove) {
        const table = remove.closest('table');
        remove.closest('tr').remove();
        table.querySelector('.empty-row').hidden = table.tBodies[0].rows.length > 1;
        refresh();
      }
    });
    const canvas = document.getElementById('signature');
    const context = canvas.getContext('2d');
    const signatureWrap = document.getElementById('signature-wrap');
    let signed = false;
    let drawing = false;
    let submitted = false;
    context.lineWidth = 3;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = '#172d39';
    context.fillStyle = '#172d39';
    function point(event) {
      const rect = canvas.getBoundingClientRect();
      return {x:(event.clientX - rect.left) * canvas.width / rect.width, y:(event.clientY - rect.top) * canvas.height / rect.height};
    }
    canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      event.preventDefault();
      canvas.setPointerCapture(event.pointerId);
      drawing = true;
      signed = true;
      const p = point(event);
      context.beginPath();
      context.arc(p.x,p.y,1.5,0,Math.PI*2);
      context.fill();
      context.beginPath();
      context.moveTo(p.x,p.y);
      refresh();
    });
    canvas.addEventListener('pointermove', event => {
      if (!drawing) return;
      const p = point(event);
      context.lineTo(p.x,p.y);
      context.stroke();
    });
    ['pointerup','pointercancel','lostpointercapture'].forEach(name => canvas.addEventListener(name, () => {
      if (!drawing) return;
      drawing = false;
      refresh();
    }));
    document.getElementById('clear-signature').addEventListener('click', () => {
      context.clearRect(0,0,canvas.width,canvas.height);
      signed = false;
      refresh();
    });
    function selectNoForVisibleQuestions(container) {
      container.querySelectorAll('input[type=radio][value=nu]:not(:disabled)').forEach(input => { input.checked = true; });
      refresh();
    }
    document.getElementById('devices-none').addEventListener('click', () => selectNoForVisibleQuestions(document.getElementById('device-questions')));
    document.getElementById('medical-none').addEventListener('click', () => selectNoForVisibleQuestions(document.getElementById('istoric')));

    function updateVisibility() {
      const femaleSection = document.getElementById('female-section');
      const showFemale = document.getElementById('sex').value !== 'M';
      femaleSection.hidden = !showFemale;
      document.querySelectorAll('[data-question]').forEach(question => {
        const detail = question.querySelector('.details');
        if (!detail) return;
        const selected = question.querySelector('input[type=radio]:checked');
        const show = selected && selected.value === 'da' && !question.closest('[hidden]');
        detail.hidden = !show;
        detail.querySelectorAll('input, select, textarea').forEach(input => { input.disabled = !show; });
      });
      femaleSection.querySelectorAll('input').forEach(input => {
        input.disabled = !showFemale || !!input.closest('.details[hidden]');
      });
      const represented = document.getElementById('reprezentat-wrap');
      const showRepresented = ['reprezentant','apartinator'].includes(document.getElementById('calitate').value);
      represented.hidden = !showRepresented;
      const representedInput = document.getElementById('reprezentat');
      representedInput.disabled = !showRepresented;
      representedInput.required = showRepresented;
    }
    function hisFieldValid(input) {
      const value = input.value.trim();
      if (!value) return true;
      const check = input.cloneNode(true);
      check.disabled = false;
      check.value = input.value;
      return check.validity.valid;
    }
    function invalidSectionInput(section) {
      return [...section.querySelectorAll('input, select, textarea')].find(input => {
        if (input.closest('#his-fields')) return !hisFieldValid(input);
        return !input.disabled && input.willValidate && !input.validity.valid;
      });
    }
    function updateSections() {
      sections.forEach(section => {
        const complete = !invalidSectionInput(section) && (section.id !== 'acord' || (signed && !drawing));
        section.classList.toggle('is-complete', complete);
        const status = section.querySelector('.section-status');
        if (complete && status) status.textContent = '';
      });
    }
    function refresh() {
      updateVisibility();
      form.querySelectorAll('.field').forEach(field => {
        const input = field.querySelector('input, select, textarea');
        if (!input) return;
        if (input.matches('input[type=text], textarea')) {
          input.setCustomValidity(input.required && !input.value.trim() ? 'Completați acest câmp.' : '');
        }
        field.querySelector('.print-value').textContent = input.tagName === 'SELECT' && input.value ? input.selectedOptions[0].textContent : input.value || '—';
        const fromHis = !!input.closest('#his-fields');
        const filled = (fromHis || !input.disabled) && input.value.trim() !== '';
        const valid = fromHis ? hisFieldValid(input) : input.validity.valid;
        field.classList.toggle('valid', filled && valid);
        const showErrors = submitted || attemptedSections.has(field.closest('section.card'));
        field.classList.toggle('invalid', showErrors && (fromHis || !input.disabled) && !valid);
      });
      form.querySelectorAll('.center-choice input').forEach(input => {
        input.closest('td').querySelector('.print-check').textContent = input.checked ? 'Da' : 'Nu';
      });
      const hisStatus = document.getElementById('his-status');
      if (hisStatus.textContent && [...form.querySelectorAll('#his-fields input, #his-fields select')].every(hisFieldValid)) {
        const status = document.getElementById('status');
        if (status.textContent === hisStatus.textContent) status.textContent = '';
        hisStatus.textContent = '';
      }
      form.querySelectorAll('[data-question]').forEach(question => {
        const radios = [...question.querySelectorAll('input[type=radio]')];
        const active = radios.length && !radios[0].disabled;
        const selected = active && radios.some(radio => radio.checked);
        question.classList.toggle('valid', !!selected);
        const showErrors = submitted || attemptedSections.has(question.closest('section.card'));
        question.classList.toggle('invalid', !!(showErrors && active && radios[0].required && !selected));
      });
      const declaration = form.elements.declaratie;
      declaration.closest('.declaration').classList.toggle('valid', declaration.checked);
      const consentErrors = submitted || attemptedSections.has(document.getElementById('acord'));
      declaration.closest('.declaration').classList.toggle('invalid', consentErrors && !declaration.checked);
      signatureWrap.classList.toggle('valid', signed);
      signatureWrap.classList.toggle('invalid', consentErrors && !signed);
      const required = [...form.querySelectorAll('input[required], select[required], textarea[required]')].filter(input => !input.disabled);
      const groups = new Set();
      let total = 1, complete = signed ? 1 : 0;
      required.forEach(input => {
        if (input.type === 'radio') {
          if (groups.has(input.name)) return;
          groups.add(input.name);
          total++;
          if (form.querySelector(`input[name="${input.name}"]:checked`)) complete++;
        } else {
          total++;
          if (input.validity.valid && (input.type === 'checkbox' ? input.checked : input.value.trim())) complete++;
        }
      });
      const percentage = Math.round(100 * complete / total);
      document.getElementById('progress-value').textContent = percentage + '%';
      document.getElementById('progress-bar').style.width = percentage + '%';
      document.getElementById('progress-text').textContent = `${complete} din ${total} câmpuri obligatorii`;
      updateSections();
    }
    form.addEventListener('input', () => refresh());
    form.addEventListener('change', () => refresh());
    form.addEventListener('submit', event => {
      event.preventDefault();
      submitted = true;
      refresh();
      const invalidHis = [...form.querySelectorAll('#his-fields input, #his-fields select')].find(input => !hisFieldValid(input));
      const hisStatus = document.getElementById('his-status');
      const invalid = [...form.elements].find(input => !input.disabled && input.willValidate && !input.validity.valid);
      const status = document.getElementById('status');
      if (invalidHis) {
        hisStatus.textContent = 'Datele din HIS sunt incorecte. Vă rugăm să anunțați personalul medical.';
        status.textContent = hisStatus.textContent;
        setSectionCollapsed(document.getElementById('date'), false);
        document.getElementById('his-fields').scrollIntoView({behavior:'smooth',block:'center'});
      } else if (invalid) {
        hisStatus.textContent = '';
        status.textContent = 'Completați câmpurile obligatorii și corectați datele marcate.';
        setSectionCollapsed(invalid.closest('section.card'), false);
        invalid.focus();
        invalid.reportValidity();
      } else if (!signed) {
        hisStatus.textContent = '';
        status.textContent = 'Vă rugăm să semnați în chenar.';
        setSectionCollapsed(document.getElementById('acord'), false);
        signatureWrap.scrollIntoView({behavior:'smooth',block:'center'});
      } else {
        hisStatus.textContent = '';
        status.textContent = 'Formularul este complet. Se deschide fereastra de tipărire.';
        window.print();
      }
    });
    const today = new Date();
    const localDate = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
    document.getElementById('data').value = localDate;
    document.getElementById('nastere').max = localDate;
    document.getElementById('menstruatie').max = localDate;
    refresh();
})();
