// js/app.js - Sistema SPA com rotas e templates
document.addEventListener('DOMContentLoaded', () => {
  const routes = {
    '': 'index.html',
    '#projetos': 'projetos.html',
    '#cadastro': 'cadastro.html'
  };

  const content = document.getElementById('app-content');

  const loadPage = async (hash) => {
    const page = routes[hash] || 'index.html';
    try {
      const res = await fetch(page);
      const html = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newContent = doc.querySelector('main').innerHTML;
      content.innerHTML = newContent;

      // Reinicializa JS após carregar página
      if (hash === '#cadastro') initForm();
      if (hash === '#projetos') initProjects();
      updateActiveNav(hash);
    } catch (err) {
      content.innerHTML = '<h2>Página não encontrada</h2>';
    }
  };

  const updateActiveNav = (hash) => {
    document.querySelectorAll('nav a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === hash);
    });
  };

  // Navegação SPA
  document.addEventListener('click', e => {
    if (e.target.matches('a[href^="#"]')) {
      e.preventDefault();
      const hash = e.target.getAttribute('href');
      history.pushState(null, null, hash);
      loadPage(hash);
    }
  });

  // Volta/passa página
  window.addEventListener('popstate', () => loadPage(location.hash || ''));

  // Carrega página inicial
  loadPage(location.hash || '');
});