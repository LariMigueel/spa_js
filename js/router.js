
// Simple client-side router using History API
export default {
  init(routes){
    this.routes = routes;
    window.addEventListener('popstate', ()=> this.render(location.pathname));
    // initial render
    this.render(location.pathname);
  },
  async render(path){
    const fn = this.routes[path] || this.routes['/'];
    await fn();
  },
  navigate(path){
    history.pushState({}, '', path);
    this.render(path);
  }
};
