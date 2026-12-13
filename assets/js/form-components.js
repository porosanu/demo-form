(() => {
    const femaleQuestions = [
      ['postmenopauza','Sunteți în postmenopauză?','menstruation'],
      ['sarcina','Sunteți gravidă sau aveți întârzieri ale ciclului menstrual?'],
      ['hormonal','Primiți tratament contraceptiv sau alte tratamente hormonale?','optional'],
      ['fertilitate','Faceți vreun tratament pentru fertilitate?','optional'],
      ['alaptare','Alăptați?']
    ];
    const detailField = (id, label, required = false, type = 'text') => `<div class="field"><div class="field-label"><label for="${id}">${label}${required ? ' <span class="req">*</span>' : ''}</label><span class="valid-mark">✓ Completat</span></div><input id="${id}" name="${id}" type="${type}" ${required ? 'required' : ''} disabled></div>`;
    function entryTable(id, headings, addLabel) {
      return `<div class="table-scroll"><table class="entry-table" data-table="${id}"><thead><tr>${headings.map(heading => `<th scope="col">${heading}</th>`).join('')}<th scope="col" class="entry-actions"><span class="small">Acțiuni</span></th></tr></thead><tbody><tr class="empty-row"><td class="entry-empty" colspan="${headings.length + 1}">Nu există înregistrări adăugate.</td></tr></tbody></table></div><button class="table-button add-entry" type="button" data-add="${id}">+ ${addLabel}</button>`;
    }
    function question([id, title, detail], required = true) {
      let inner = '';
      if (Array.isArray(detail)) {
        inner = `<div class="grid">${detail.map(([suffix, label, type]) => detailField(id+'-'+suffix, label, false, type)).join('')}</div>`;
      } else if (detail === 'operations') {
        inner = entryTable(id,['Data intervenției','Tipul intervenției'],'Adaugă intervenție');
      } else if (detail === 'imaging') {
        inner = entryTable(id,['Tip investigație','Segment examinat','Data','În acest centru'],'Adaugă investigație');
      } else if (detail === 'menstruation') {
        inner = detailField('menstruatie','Data ultimei menstruații',false,'date');
      } else if (detail === 'implant-details') {
        inner = detailField(id+'-detalii','Precizați tipul, localizarea, numărul și, dacă este cunoscut, modelul dispozitivului sau implantului.');
      } else if (detail === 'patch-details') {
        inner = detailField(id+'-detalii','Precizați tipul și localizarea plasturelui și dacă îl veți purta în timpul examinării.');
      } else if (detail === 'skin-details') {
        inner = detailField(id+'-detalii','Precizați localizarea și numărul acestora, în special în zona examinată.');
      } else if (detail === 'symptom-details') {
        inner = detailField(id+'-detalii','Descrieți problemele respiratorii sau motorii și simptomele care pot apărea în timpul examinării.');
      } else if (detail === 'claustrophobia-details') {
        inner = detailField(id+'-detalii','Descrieți reacțiile resimțite în spații închise sau la examinări IRM anterioare.');
      } else if (detail) {
        inner = detailField(id+'-detalii','Vă rugăm să specificați',detail === 'required');
      }
      const showOn = detail === 'menstruation' ? 'nu' : 'da';
      return `<div class="question" data-question><div class="question-top"><p class="question-title" id="${id}-label">${title}${required ? ' <span class="req">*</span>' : ''}</p><span class="valid-mark">✓ Răspuns</span></div><div class="choices" role="radiogroup" aria-labelledby="${id}-label"><label class="choice"><input type="radio" name="${id}" value="da" ${required ? 'required' : ''}> Da</label><label class="choice"><input type="radio" name="${id}" value="nu"> Nu</label></div>${inner ? `<div class="details" data-show-on="${showOn}" hidden>${inner}</div>` : ''}</div>`;
    }
    function prepareField(field) {
      const value = document.createElement('span');
      value.className = 'print-value';
      value.setAttribute('aria-hidden','true');
      field.appendChild(value);
    }
    window.FormComponents = {detailField, question, prepareField, femaleQuestions};
})();
