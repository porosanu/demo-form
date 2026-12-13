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
      ['intracranian','Aveți clipuri sau cipuri intracraniene?','implant-details'],
      ['cardiace','Aveți pacemaker, defibrilator cardioverter sau proteză valvulară cardiacă?','implant-details'],
      ['electronice','Aveți implanturi ori dispozitive electronice sau auditive (de exemplu, dispozitive cu activare magnetică, neurostimulatori, implanturi cohleare, aparate auditive, pompe de insulină sau medicamente, electrozi ori cabluri)?','implant-details'],
      ['ortopedice','Aveți materiale de osteosinteză sau proteze ortopedice, de membre, oculare ori dentare?','implant-details'],
      ['vasculare','Aveți stenturi, filtre venoase, antene, șunturi spinale sau intraventriculare ori catetere metalice?','implant-details'],
      ['radioactive','Aveți implanturi radioactive?','implant-details'],
      ['plasturi','Purtați plasturi medicalizați (de exemplu, cu nicotină sau nitroglicerină)?','patch-details'],
      ['diu','Aveți dispozitiv intrauterin sau pesar?','implant-details'],
      ['tatuaje','Aveți tatuaje sau machiaj permanent?','skin-details'],
      ['piercing','Aveți piercing?','skin-details'],
      ['alte-implanturi','Aveți alte implanturi (de exemplu, mamare sau peniene)?','implant-details'],
      ['respirator','Aveți probleme respiratorii sau motorii?','symptom-details'],
      ['claustrofobie','Suferiți de claustrofobie?','claustrophobia-details']
    ];
    const consent = [
      ['acord-investigatie','Sunteți de acord cu efectuarea investigației?',true],
      ['acord-iv','Sunteți de acord cu administrarea intravenoasă a substanței de contrast, dacă este cazul?',false],
      ['apartinatori','Doriți ca aparținătorii să fie informați despre starea dumneavoastră de sănătate?',true]
    ];
    document.getElementById('medical-questions').innerHTML = medical.map(item => question(item)).join('');
    document.getElementById('female-questions').innerHTML = femaleQuestions.map(item => question(item, false)).join('');
    document.getElementById('device-questions').innerHTML = devices.map(([id,title,detail]) => question([id,title,detail])).join('');
    document.getElementById('additional-question').innerHTML = question(['alte-informatii','Există alte informații pe care trebuie să ni le aduceți la cunoștință?','required']);
    document.getElementById('consent-questions').innerHTML = consent.map(([id,title,required]) => question([id,title,null],required)).join('');
    window.initFormBehavior();
})();
