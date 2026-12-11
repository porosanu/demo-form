(() => {
    const {question, femaleQuestions} = window.FormComponents;
    const medical = [
      ['imagistica','Ați efectuat și alte investigații imagistice?','imaging'],
      ['alergii','Aveți alergii la medicamente, alimente sau înțepătura de albină?', [['la-ce','Dacă da, la ce?'],['manifestare','Cum se manifestă?']]],
      ['operatii','Ați suferit intervenții chirurgicale?','operations'],
      ['colostoma','Aveți colostomă?'],
      ['sonda','Aveți sondă urinară?'],
      ['chimioterapie','Ați făcut chimioterapie?', [['cand','Dacă da, când?']]],
      ['radioterapie','Ați făcut radioterapie?', [['cand','Dacă da, când?']]],
      ['imunoterapie','Ați făcut imunoterapie?', [['cand','Dacă da, când?']]]
    ];
    const examination = [
      ['claustrofobie','Claustrofobie'],
      ['obiecte-metalice','Obiecte metalice / bariu în câmpul de examinare'],
      ['vertij','Vertij în decubit dorsal'],
      ['dureri','Dureri puternice, agitație']
    ];
    const contrast = [
      ['alergie-iod','Alergie la iod'],
      ['astm','Astm, atopii'],
      ['boli-renale','Boli renale'],
      ['metformin','Diabet zaharat în tratament cu Metformin (Siofor)'],
      ['hipertiroidism','Hipertiroidism'],
      ['mielom','Mielom multiplu'],
      ['cardiorespirator','Boli cardiorespiratorii severe'],
      ['hepatice','Boli hepatice severe'],
      ['glaucom','Glaucom'],
      ['paraproteinemii','Paraproteinemii (mielomatoză sau macroglobulinemie Waldenström)'],
      ['epilepsie','Epilepsie']
    ];
    const checkboxes = items => items.map(([id, title]) =>
      `<label class="choice"><input type="checkbox" name="${id}"> ${title}</label>`
    ).join('');
    const consent = [
      ['acord-investigatie','Sunteți de acord cu efectuarea investigației?',true],
      ['acord-iv','Sunteți de acord cu administrarea intravenoasă a substanței de contrast iodate?',false],
      ['acord-oral','Sunteți de acord cu administrarea orală a substanței de contrast, dacă este cazul?',false],
      ['apartinatori','Doriți ca aparținătorii să fie informați despre starea dumneavoastră de sănătate?',true]
    ];
    document.getElementById('medical-questions').innerHTML = medical.map(item => question(item)).join('');
    document.getElementById('female-questions').innerHTML = femaleQuestions.map(item => question(item, false)).join('');
    document.getElementById('examination-contraindications').innerHTML = checkboxes(examination);
    document.getElementById('contrast-contraindications').innerHTML = checkboxes(contrast);
    document.getElementById('allergy-question').innerHTML = question(['reactii-alergice','Ați avut reacții alergice?', [['la-ce','Dacă da, la ce?']]]);
    document.getElementById('additional-question').innerHTML = question(['alte-informatii','Există alte informații pe care trebuie să ni le aduceți la cunoștință?','required']);
    document.getElementById('consent-questions').innerHTML = consent.map(([id,title,required]) => question([id,title,null],required)).join('');
    window.initFormBehavior();
})();
