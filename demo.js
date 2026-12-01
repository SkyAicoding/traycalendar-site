const modes = document.querySelector('.modes');
modes.addEventListener('change', (event) => {
  if (event.target.name !== 'mode') return;
  const listSelected = event.target.value === 'list';
  document.getElementById('month').hidden = listSelected;
  document.getElementById('list').hidden = !listSelected;
});