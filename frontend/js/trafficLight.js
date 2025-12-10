// Traffic Light Component
class TrafficLight {
  static initialized = false;

  constructor(container) {
    this.container = container;
    this.init();
  }

  init() {
    // Only create traffic light if it doesn't exist
    if (document.querySelector('.traffic-light-container')) {
      return;
    }

    const trafficLightHTML = `
      <div class="traffic-light-container">
        <div class="traffic-light">
          <div class="traffic-light-circle red" data-route="/red" title="Red Level Threats"></div>
          <div class="traffic-light-circle yellow" data-route="/yellow" title="Yellow Level Threats"></div>
          <div class="traffic-light-circle green" data-route="/green" title="Green Level Threats"></div>
        </div>
      </div>
    `;
    
    this.container.insertAdjacentHTML('beforeend', trafficLightHTML);
    
    // Only attach event listeners once
    if (!TrafficLight.initialized) {
      this.attachEventListeners();
      TrafficLight.initialized = true;
    }
  }

  attachEventListeners() {
    // Use event delegation on document body to handle clicks
    document.body.addEventListener('click', (e) => {
      const circle = e.target.closest('.traffic-light-circle');
      if (circle) {
        const route = circle.getAttribute('data-route');
        if (window.router) {
          window.router.navigate(route);
        }
      }
    });
  }
}

