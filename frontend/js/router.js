// Simple client-side router for single-page application
class Router {
  constructor() {
    this.routes = {
      '/': () => this.renderHome(),
      '/green': () => this.renderThreatPage('green', 'Green Level Threats'),
      '/yellow': () => this.renderThreatPage('yellow', 'Yellow Level Threats'),
      '/red': () => this.renderThreatPage('red', 'Red Level Threats')
    };
    this.currentRoute = '/';
    this.init();
  }

  init() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
      const hash = window.location.hash.slice(1) || '/';
      this.navigate(hash, false);
    });

    // Handle hash changes
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1) || '/';
      this.navigate(hash, false);
    });

    // Handle initial load
    const hash = window.location.hash.slice(1) || '/';
    this.navigate(hash, false);
  }

  navigate(path, updateHash = true) {
    // Normalize path
    if (path === '' || path === '/') {
      path = '/';
    } else if (!path.startsWith('/')) {
      path = '/' + path;
    }

    // Check if route exists
    if (this.routes[path]) {
      this.currentRoute = path;
      
      if (updateHash) {
        window.location.hash = path === '/' ? '' : path;
      }
      
      this.routes[path]();
    } else {
      // Route not found, redirect to home
      this.navigate('/', updateHash);
    }
  }

  renderHome() {
    const app = document.getElementById('app');
    app.innerHTML = createHeader() + createHomePage() + createFooter();
    
    // Ensure traffic light is always present
    if (!document.querySelector('.traffic-light-container')) {
      new TrafficLight(document.body);
    }
  }

  renderThreatPage(level, levelName) {
    const app = document.getElementById('app');
    app.innerHTML = createHeader() + createThreatPage(level, levelName) + createFooter();
    
    // Ensure traffic light is always present
    if (!document.querySelector('.traffic-light-container')) {
      new TrafficLight(document.body);
    }
  }
}

