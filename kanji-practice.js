document.querySelector('.kanji-practice').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const input = form.elements.namedItem('reading');
  const expected = form.dataset.reading;
  const entered = input.value.normalize('NFC').trim();
  const result = form.querySelector('output');
  const answer = form.querySelector('.kanji-practice-answer');

  if (!/^[ぁ-ゖ]+$/.test(entered)) {
    result.textContent = '請輸入平假名。';
    answer.hidden = true;
    input.focus();
    return;
  }

  result.textContent = entered === expected
    ? `答對了！${expected}`
    : `正確讀音是 ${expected}。`;
  answer.hidden = false;
});
