const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.projects article')];
const dialog = document.querySelector('dialog');
const reading = dialog.querySelector('.reading');

function showProject(article) {
  const content = article.querySelector('.copy').cloneNode(true);
  content.querySelector('button').remove();
  content.querySelector('h3').id = 'case-title';
  reading.replaceChildren(content);
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const article of projects) {
  const trigger = document.createElement('button');
  trigger.className = 'expand';
  trigger.textContent = '↗';
  trigger.setAttribute('aria-label', '查看' + article.querySelector('h3').textContent + '项目详情');
  trigger.setAttribute('aria-haspopup', 'dialog');
  article.querySelector('.copy').append(trigger);
  trigger.addEventListener('click', () => showProject(article));
}

filters.hidden = false;
filters.addEventListener('click', event => {
  const selection = event.target.closest('button');
  if (!selection) return;
  const type = selection.dataset.type;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button === selection));
  }
  for (const project of projects) {
    project.hidden = type !== 'all' && !project.dataset.type.split(' ').includes(type);
  }
});

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
document.body.classList.add('interactive');
