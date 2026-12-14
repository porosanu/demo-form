(() => {
    const {question, femaleQuestions} = window.FormComponents;
    document.getElementById('female-questions').innerHTML = femaleQuestions
      .map(item => question(item, item[0] === 'postmenopauza' || item[0] === 'sarcina'))
      .join('');
    document.getElementById('consent-questions').innerHTML = question([
      'acord-investigatie',
      'Sunteți de acord cu efectuarea radiografiei? Selectați „Nu” dacă refuzați investigația.'
    ]);
    window.initFormBehavior();
})();
