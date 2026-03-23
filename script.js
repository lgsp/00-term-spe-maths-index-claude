// ── SCROLL FADE-IN ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.06 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── QR CODES ──
const apps = [
  { id:'01', label:'Combinatoire et dénombrement',           color:'#10b981', url:'https://lgsp.github.io/term-01-comb-claude/' },
  { id:'02', label:'Manipulation des vecteurs, des droites et des plans de l’espace',color:'#3b82f6', url:'https://lgsp.github.io/term-02-mvdpe-claude/' },
  { id:'03', label:'Orthogonalité et distances dans l’espace',color:'#3b82f6', url:'https://lgsp.github.io/term-03-ode-claude/' },
  { id:'04', label:'Représentations paramétriques et équations cartésiennes',  color:'#3b82f6', url:'https://lgsp.github.io/term-04-rpec-claude/' },
  { id:'05', label:'Suites',                 color:'#10b981', url:'https://lgsp.github.io/term-05-suites-claude/' },
  { id:'06', label:'Limites des fonctions',  color:'#10b981', url:'https://lgsp.github.io/term-06-lf-claude/' },
  { id:'07', label:'Compléments dérivation', color:'#10b981', url:'https://lgsp.github.io/term-07-cd-claude/' },
  { id:'08', label:'Continuité des fonctions d’une variable réelle',             color:'#10b981', url:'https://lgsp.github.io/term-08-cfvr-claude/' },
  { id:'09', label:'Fonction logarithme',    color:'#f59e0b', url:'https://lgsp.github.io/term-09-fln-claude/' },
  { id:'10', label:'Fonctions sinus et cosinus',              color:'#f59e0b', url:'https://lgsp.github.io/term-10-fsc-claude/' },
  { id:'11', label:'Primitives, équations différentielles', color:'#f59e0b', url:'https://lgsp.github.io/term-11-ed-claude/' },
  { id:'12', label:'Calcul intégral',        color:'#f59e0b', url:'https://lgsp.github.io/term-12-ci-claude/' },
  { id:'13', label:'Succession d’épreuves indépendantes, schéma de Bernoulli',    color:'#ec4899', url:'https://lgsp.github.io/term-13-sblb-claude/' },
  { id:'14', label:'Sommes de variables aléatoires', color:'#ec4899', url:'https://lgsp.github.io/term-14-sva-claude/' },
  { id:'15', label:'Concentration, loi des grands nombres', color:'#ec4899', url:'https://lgsp.github.io/term-15-clgn-claude/' },
];

const grid = document.getElementById('qr-grid');
apps.forEach(app => {
  const card = document.createElement('div');
  card.className = 'qr-card';
  card.innerHTML = `
    <div class="qr-wrap" id="qr-${app.id}"></div>
    <div class="qr-id" style="color:${app.color}">APP ${app.id}</div>
    <div class="qr-name">${app.label}</div>
  `;
  grid.appendChild(card);
  requestAnimationFrame(() => {
    new QRCode(document.getElementById(`qr-${app.id}`), {
      text: app.url,
      width: 92, height: 92,
      colorDark: '#0a0c0e',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  });
});