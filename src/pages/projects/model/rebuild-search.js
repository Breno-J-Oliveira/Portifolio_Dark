(() => {
  const search = document.getElementById('project-search');
  const input = document.getElementById('project-query');
  const reset = document.getElementById('project-search-reset');
  const status = document.getElementById('project-search-status');
  const empty = document.getElementById('project-empty');
  const index = document.getElementById('indice-projetos');
  const fold = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const projects = [...document.querySelectorAll('.project-entry')].map(entry => ({
    entry,
    link: index.querySelector('a[href="#' + entry.id + '"]'),
    text: fold(entry.querySelector('.case-intro').textContent + ' ' + entry.closest('section').querySelector('h2').textContent)
  }));
  const sections = [...new Set(projects.map(project => project.entry.closest('section')))];

  function update() {
    const query = fold(input.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const {entry, link, text} of projects) {
      const match = query.every(word => text.includes(word));
      entry.hidden = link.hidden = !match;
      if (match) visible++;
    }
    for (const section of sections) {
      section.hidden = !section.querySelector('.project-entry:not([hidden])');
    }
    empty.hidden = visible !== 0;
    index.hidden = visible === 0;
    reset.hidden = input.value.length === 0;
    const count = visible === 1 ? '1 projeto encontrado.' : visible + ' projetos encontrados.';
    status.textContent = query.length ? count : '';
  }

  input.addEventListener('input', update);
  reset.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });
  function showLinkedProject() {
    const target = projects.find(project => '#' + project.entry.id === location.hash);
    if (target?.entry.hidden) {
      input.value = '';
      update();
      target.entry.scrollIntoView();
    }
  }
  addEventListener('hashchange', showLinkedProject);
  addEventListener('pageshow', () => {
    update();
    showLinkedProject();
  });
  search.hidden = false;
  update();
})();
