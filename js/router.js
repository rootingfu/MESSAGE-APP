const router = {
  routes: {},

  addRoute: function(path, template) {
    this.routes[path] = template;
  },

  navigate: function() {
    const path = window.location.hash.substring(1) || 'login';
    const template = this.routes[path] || this.routes['login'];

    document.getElementById('app').innerHTML = template();
  }
};

window.addEventListener('hashchange', () => router.navigate());
