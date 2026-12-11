(() => {
    const {question, femaleQuestions} = window.FormComponents;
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
    document.getElementById('female-questions').innerHTML = femaleQuestions.map(item => question(item, false)).join('');
    document.getElementById('device-questions').innerHTML = devices.map(([id,title]) => question([id,title,'optional'])).join('');
    document.getElementById('additional-question').innerHTML = question(['alte-informatii','Există alte informații pe care trebuie să ni le aduceți la cunoștință?','required']);
    document.getElementById('consent-questions').innerHTML = consent.map(([id,title,required]) => question([id,title,null],required)).join('');
    window.initFormBehavior();
})();
