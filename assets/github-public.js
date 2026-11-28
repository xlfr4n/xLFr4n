(() => {
  'use strict';
  const button = document.querySelector('#github-public-load');
  const status = document.querySelector('#github-public-status');
  const results = document.querySelector('#github-public-results');
  if (!button || !status || !results) return;
  const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Fecha no disponible' : new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
  };
  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Consultando…';
    status.textContent = 'Consultando la API pública oficial de GitHub…';
    results.replaceChildren();
    try {
      const response = await fetch('https://api.github.com/users/xlfr4n/repos?per_page=12&sort=updated&type=owner', { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error('GitHub API respondió HTTP ' + response.status);
      const data = await response.json();
      const publicRepos = data.filter((repo) => !repo.private && !repo.fork && !repo.archived).slice(0, 8);
      if (!publicRepos.length) {
        status.textContent = 'La API no devolvió repositorios públicos en esta consulta.';
        button.disabled = false;
        button.textContent = 'Reintentar consulta';
        return;
      }
      publicRepos.forEach((repo) => {
        const card = document.createElement('article');
        card.className = 'github-public-card';
        const title = document.createElement('h3');
        const link = document.createElement('a');
        link.href = repo.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = repo.name;
        title.append(link);
        const description = document.createElement('p');
        description.textContent = repo.description || 'Sin descripción pública.';
        const meta = document.createElement('p');
        meta.className = 'github-public-meta';
        meta.textContent = [repo.language || 'Lenguaje no indicado', 'Actualizado ' + formatDate(repo.pushed_at)].join(' · ');
        card.append(title, description, meta);
        results.append(card);
      });
      status.textContent = 'Se muestran ' + publicRepos.length + ' repositorios públicos. Los privados se excluyen.';
      button.textContent = 'Datos cargados';
    } catch (error) {
      status.textContent = 'No se pudo consultar GitHub: ' + error.message + '. Los enlaces estáticos siguen disponibles.';
      button.disabled = false;
      button.textContent = 'Reintentar consulta';
    }
  });
})();