/* ===================================================================
   FinPilot — logique partagée (store par profil, navigation, thème)
   Inclus sur toutes les pages de l'app (après profiles.js).
=================================================================== */

/* --- garde : un profil actif est requis pour accéder à l'app --- */
if(typeof getActive!=='function'||!getActive()){location.replace("../index.html");}

const PID=(typeof getActive==='function'&&getActive())||"none";
const LS="finpilot_data_v1__"+PID;   // données cloisonnées par profil
const DEFAULT={xp:0,seen:{},quizDone:{},mastery:{C5:0,C6:0,C7:0,C8:0,C9:0},
  attempts:{C5:0,C6:0,C7:0,C8:0,C9:0},correct:{C5:0,C6:0,C7:0,C8:0,C9:0},
  errors:{},studyMin:0,streak:0,lastDay:null,badges:[],theme:"dark",examScores:[],
  casDone:{}};

let _mem=null; // fallback mémoire si localStorage indisponible (mode privé)
function _get(){try{return localStorage.getItem(LS);}catch(e){return _mem;}}
function _set(v){try{localStorage.setItem(LS,v);}catch(e){_mem=v;}}
function _del(){try{localStorage.removeItem(LS);}catch(e){}_mem=null;}
let S=loadStore();
function loadStore(){try{return Object.assign(JSON.parse(JSON.stringify(DEFAULT)),JSON.parse(_get())||{})}catch(e){return JSON.parse(JSON.stringify(DEFAULT))}}
function save(){_set(JSON.stringify(S));}
function resetAll(){_del();location.reload();}

/* ----- XP & niveaux ----- */
function level(){return Math.floor(S.xp/120)+1}
function xpInLevel(){return S.xp%120}
function levelTitle(){const l=level();return l<3?"Étudiant en finance":l<6?"Analyste Junior":l<10?"Analyste Financier":l<15?"Banquier d'Affaires":"Expert en Valorisation"}
function addXP(n){S.xp+=n;checkBadges();save();renderXP();}

/* ----- enregistrement des réponses par compétence ----- */
function recordAnswer(comp,ok,notionId){
  if(!comp)return;
  S.attempts[comp]=(S.attempts[comp]||0)+1;
  if(ok)S.correct[comp]=(S.correct[comp]||0)+1;
  else if(notionId){S.errors[notionId]=(S.errors[notionId]||0)+1;}
  S.mastery[comp]=Math.round(100*(S.correct[comp]||0)/Math.max(1,S.attempts[comp]||1));
  markDay();save();
}
function markDay(){const d=new Date().toDateString();if(S.lastDay!==d){const y=new Date(Date.now()-864e5).toDateString();S.streak=(S.lastDay===y)?(S.streak+1):1;S.lastDay=d;save();}}

/* ----- badges ----- */
const BADGES=[
 {id:"first",n:"Premier pas",d:"Ouvrir une première notion",ic:"🚀",t:s=>Object.keys(s.seen).length>=1},
 {id:"explorer",n:"Explorateur",d:"Lire 8 notions",ic:"🧭",t:s=>Object.keys(s.seen).length>=8},
 {id:"quizz",n:"Bûcheur",d:"Réussir 20 questions",ic:"📚",t:s=>Object.values(s.correct).reduce((a,b)=>a+b,0)>=20},
 {id:"streak3",n:"Régularité",d:"3 jours de suite",ic:"🔥",t:s=>s.streak>=3},
 {id:"c9",n:"Valorisateur",d:"Maîtrise C9 ≥ 70%",ic:"💎",t:s=>s.mastery.C9>=70},
 {id:"allcomp",n:"Polyvalent",d:"Les 5 compétences ≥ 50%",ic:"⭐",t:s=>["C5","C6","C7","C8","C9"].every(c=>s.mastery[c]>=50)},
 {id:"exam",n:"Certifiable",d:"Examen blanc ≥ 12/20",ic:"🎓",t:s=>(s.examScores||[]).some(e=>e.note>=12)},
 {id:"lvl10",n:"Banquier d'affaires",d:"Atteindre le niveau 10",ic:"🏦",t:s=>level()>=10},
];
function checkBadges(){let nw=null;BADGES.forEach(b=>{if(!S.badges.includes(b.id)&&b.t(S)){S.badges.push(b.id);nw=b;}});if(nw){save();toast("Badge débloqué : "+nw.n,nw.ic);}}

/* ----- toast ----- */
function toast(msg,ic="✨"){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.innerHTML=`<span>${ic}</span> ${msg}`;t.classList.add('show');clearTimeout(window._tt);window._tt=setTimeout(()=>t.classList.remove('show'),2600);}

/* ----- thème ----- */
function applyTheme(){document.body.setAttribute('data-theme',S.theme);const i=document.getElementById('themeIcon'),l=document.getElementById('themeLbl');if(i)i.textContent=S.theme==='dark'?'☀️':'🌙';if(l)l.textContent=S.theme==='dark'?'Mode clair':'Mode sombre';}
function toggleTheme(){S.theme=S.theme==='dark'?'light':'dark';save();applyTheme();}

/* ----- navigation (sidebar) ----- */
const NAV=[
 {grp:"Pilotage"},
 {id:"dashboard",ic:"📊",l:"Tableau de bord",h:"dashboard.html"},
 {id:"carte",ic:"🗺️",l:"Carte des compétences",h:"carte.html"},
 {grp:"Apprendre"},
 {id:"cours",ic:"📖",l:"Comprendre (cours)",h:"cours.html"},
 {id:"cas",ic:"🧩",l:"Études de cas",h:"cas.html"},
 {grp:"S'évaluer"},
 {id:"quiz",ic:"✅",l:"Quiz",h:"quiz.html"},
 {id:"examen",ic:"🎓",l:"Mode certification",h:"examen.html"},
 {grp:"Réviser"},
 {id:"revision",ic:"🃏",l:"Révision & formules",h:"revision.html"},
 {id:"simulateurs",ic:"🧮",l:"Simulateurs",h:"simulateurs.html"},
 {id:"assistant",ic:"💬",l:"Assistant cours",h:"assistant.html"},
];
function renderSidebar(active){
  const nav=document.getElementById('nav');if(!nav)return;
  nav.innerHTML=NAV.map(n=>n.grp?`<div class="navlbl">${n.grp}</div>`:
    `<a class="navbtn ${n.id===active?'active':''}" href="${n.h}"><span class="ic">${n.ic}</span>${n.l}</a>`).join('');
}
function renderXP(){
  const el=document.getElementById('xpchip');if(!el)return;
  el.innerHTML=`<div class="lvl">${level()}</div><div><small>${levelTitle()}</small><b>${S.xp} XP</b></div>`;
}
/* chip profil + bouton changer de profil dans le pied de sidebar */
function renderProfileFoot(){
  const foot=document.querySelector('.side-foot');if(!foot)return;
  const p=(typeof currentProfile==='function')?currentProfile():null;
  if(document.getElementById('profChip'))return; // une seule fois
  const div=document.createElement('div');div.id='profChip';
  const name=p?p.name:"Profil";const col=p?p.color:"var(--acc)";const ini=(name||"?").slice(0,1).toUpperCase();
  div.innerHTML=`<div class="profchip"><div class="profav" style="background:${col}">${ini}</div><div style="min-width:0"><b style="display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${name}</b><a class="small" style="cursor:pointer" onclick="switchProfile()">↔ Changer de profil</a></div></div>`;
  foot.insertBefore(div,foot.firstChild);
}
function switchProfile(){location.href="../index.html";}
function initShell(active){renderSidebar(active);applyTheme();renderXP();renderProfileFoot();markDay();}

/* utilitaires format */
function fmt(n,d=0){return (n==null||isNaN(n))?"–":Number(n).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});}
function eur(n,d=0){return fmt(n,d)+" €";}
function pct(n,d=1){return fmt(n,d)+" %";}
function compColor(c){return {C5:"var(--c5)",C6:"var(--c6)",C7:"var(--c7)",C8:"var(--c8)",C9:"var(--c9)"}[c];}
function compName(c){return {C5:"Évaluer les besoins",C6:"Choisir un financement",C7:"Organiser la gestion",C8:"Contrôler la performance",C9:"Analyser les états financiers"}[c];}
