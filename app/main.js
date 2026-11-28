// Japan in Numbers — hash router. Routes:
//   #/            overview
//   #/population  population
//   #/economy     economy
//   #/society     society
//   #/explore     indicator explorer + prefecture comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { bindView, economyView, exploreView, overview, populationView, societyView } from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '': { title: 'Japan in Numbers', render: overview },
  population: { title: 'Population | Japan in Numbers', render: populationView },
  economy: { title: 'Economy | Japan in Numbers', render: economyView },
  society: { title: 'Society | Japan in Numbers', render: societyView },
  explore: { title: 'Explore | Japan in Numbers', render: exploreView },
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [null, ''])[1];
  const found = ROUTES[route];
  if (found) {
    document.title = found.title;
    app.innerHTML = found.render();
    bindView(app, route);
  } else {
    document.title = 'Not found | Japan in Numbers';
    app.innerHTML = `<section class="hero slim"><h1>Page not found</h1>
      <p class="lede">That page does not exist on this site. Try the overview.</p>
      <p><a class="btn" href="#/">Back to the overview</a></p></section>`;
  }
  document.querySelectorAll('nav a[data-route]').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
