
import Router from './router.js';
import Templates from './templates.js';
import Storage from './storage.js';
import Validation from './validation.js';

const appEl = document.getElementById('app');
const navLinks = document.querySelectorAll('a[data-link]');

function setActiveLink(path){
  navLinks.forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href')===path);
  });
}

// Route definitions: path -> render function
const routes = {
  '/': async () => {
    appEl.innerHTML = Templates.home();
    setActiveLink('/');
  },
  '/projetos': async () => {
    appEl.innerHTML = Templates.projects();
    setActiveLink('/projetos');
  },
  '/cadastro': async () => {
    appEl.innerHTML = Templates.registerForm();
    setActiveLink('/cadastro');
    Validation.setupForm(document.getElementById('form-cadastro'), Storage);
  },
  '/registros': async () => {
    const data = Storage.getAll();
    appEl.innerHTML = Templates.registrations(data);
    setActiveLink('/registros');
    // attach delete handlers
    document.querySelectorAll('[data-delete]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const cpf = btn.getAttribute('data-delete');
        if(confirm('Remover registro com CPF ' + cpf + '?')){
          Storage.remove(cpf);
          // re-render route
          Router.navigate('/registros');
          showToast('Registro removido');
        }
      });
    });
  }
};

function showToast(text, ms=3000){
  const t = document.createElement('div');
  t.className='toast'; t.textContent = text;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(), ms);
}

// initialize router
Router.init(routes);

// handle internal links (prevent full reload)
document.addEventListener('click', (e)=>{
  const a = e.target.closest('a[data-link]');
  if(a){
    e.preventDefault();
    const href = a.getAttribute('href');
    Router.navigate(href);
  }
});

// expose for templates
window.showToast = showToast;
