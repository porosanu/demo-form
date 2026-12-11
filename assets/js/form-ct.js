(() => {
    const {question, femaleQuestions} = window.FormComponents;
    const medical = [
      ['imagistica','Ați efectuat și alte investigații imagistice?','imaging'],
      ['alergii','Aveți alergii la medicamente, alimente sau înțepătura de albină?', [['la-ce','La ce?'],['manifestare','Cum se manifestă?']]],
      ['operatii','Ați suferit intervenții chirurgicale?','operations'],
      ['colostoma','Aveți colostomă?'],
      ['sonda','Aveți sondă urinară?'],
      ['chimioterapie','Ați făcut chimioterapie?', [['cand','Când a fost ultima dată?']]],
      ['radioterapie','Ați făcut radioterapie?', [['cand','Când a fost ultima dată?']]],
      ['imunoterapie','Ați făcut imunoterapie?', [['cand','Când a fost ultima dată?']]]
    ];
    const examination = [
      ['claustrofobie','Aveți claustrofobie?'],
      ['obiecte-metalice','Aveți implanturi sau obiecte metalice în câmpul de examinare?'],
      ['vertij','Aveți vertij în decubit dorsal?'],
      ['dureri','Aveți dureri puternice sau agitație?']
    ];
    const contrast = [
      ['alergie-iod','Aveți alergie la iod?'],
      ['astm','Aveți astm sau atopii?'],
      ['boli-renale','Suferiți de boli renale?'],
      ['metformin','Aveți diabet zaharat și urmați tratament cu Metformin (Siofor)?'],
      ['hipertiroidism','Suferiți de hipertiroidism?'],
      ['mielom','Suferiți de mielom multiplu?'],
      ['cardiorespirator','Suferiți de boli cardiorespiratorii severe?'],
      ['hepatice','Suferiți de boli hepatice severe?'],
      ['glaucom','Suferiți de glaucom?'],
      ['paraproteinemii','Suferiți de paraproteinemii (mielomatoză sau macroglobulinemie Waldenström)?'],
      ['epilepsie','Suferiți de epilepsie?']
    ];
    const consent = [
      ['acord-investigatie','Sunteți de acord cu efectuarea investigației?',true],
      ['acord-iv','Sunteți de acord cu administrarea intravenoasă a substanței de contrast iodate?',false],
      ['acord-oral','Sunteți de acord cu administrarea orală a substanței de contrast, dacă este cazul?',false],
      ['apartinatori','Doriți ca aparținătorii să fie informați despre starea dumneavoastră de sănătate?',true]
    ];
    document.getElementById('medical-questions').innerHTML = medical.map(item => question(item)).join('');
    document.getElementById('female-questions').innerHTML = femaleQuestions.map(item => question(item, false)).join('');
    document.getElementById('examination-contraindications').innerHTML = examination.map(item => question([item[0],item[1],null])).join('');
    document.getElementById('contrast-contraindications').innerHTML = contrast.map(item => question([item[0],item[1],null])).join('');
    document.getElementById('additional-question').innerHTML = question(['alte-informatii','Există alte informații pe care trebuie să ni le aduceți la cunoștință?','required']);
    document.getElementById('consent-questions').innerHTML = consent.map(([id,title,required]) => question([id,title,null],required)).join('');
    window.initFormBehavior();
})();
