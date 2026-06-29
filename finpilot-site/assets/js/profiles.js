/* ===================================================================
   FinPilot — Gestion des profils (local, multi-utilisateurs)
   Jusqu'à 5 profils, chacun protégé par un code. Aucune donnée en ligne.
   La progression de chaque profil est stockée séparément (voir app.js).
=================================================================== */
const PROF_KEY="finpilot_profiles_v1";
const ACTIVE_KEY="finpilot_active_v1";
const MAX_PROFILES=5;
const AVATAR_COLORS=["#7c5cff","#3b82f6","#22d3ee","#34d399","#f5b54b","#fb7185","#a78bfa","#f472b6"];

let _memP={};
function _lget(k){try{return localStorage.getItem(k);}catch(e){return _memP[k]||null;}}
function _lset(k,v){try{localStorage.setItem(k,v);}catch(e){_memP[k]=v;}}
function _ldel(k){try{localStorage.removeItem(k);}catch(e){}delete _memP[k];}

/* hash simple (non cryptographique) — suffisant pour un verrou local */
function hashCode(s){let h=5381;s=String(s);for(let i=0;i<s.length;i++){h=((h<<5)+h)+s.charCodeAt(i);h|=0;}return "h"+(h>>>0).toString(36);}

function getProfiles(){try{return JSON.parse(_lget(PROF_KEY)||"[]");}catch(e){return [];}}
function saveProfiles(a){_lset(PROF_KEY,JSON.stringify(a));}
function getActive(){return _lget(ACTIVE_KEY);}
function setActive(id){_lset(ACTIVE_KEY,id);}
function clearActive(){_ldel(ACTIVE_KEY);}
function currentProfile(){const id=getActive();return getProfiles().find(p=>p.id===id)||null;}

function createProfile(name,code){
  const ps=getProfiles();
  if(ps.length>=MAX_PROFILES)return {error:"Maximum "+MAX_PROFILES+" profils atteint."};
  name=(name||"").trim();
  if(name.length<2)return {error:"Le nom doit faire au moins 2 caractères."};
  if(!/^\d{4,8}$/.test(code))return {error:"Le code doit comporter 4 à 8 chiffres."};
  if(ps.some(p=>p.name.toLowerCase()===name.toLowerCase()))return {error:"Ce nom existe déjà."};
  const id="p_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const color=AVATAR_COLORS[ps.length%AVATAR_COLORS.length];
  const prof={id,name,color,code:hashCode(code),created:Date.now()};
  ps.push(prof);saveProfiles(ps);
  return {profile:prof};
}
function verifyCode(id,code){const p=getProfiles().find(x=>x.id===id);return p&&p.code===hashCode(code);}
function deleteProfile(id){
  saveProfiles(getProfiles().filter(p=>p.id!==id));
  try{localStorage.removeItem("finpilot_data_v1__"+id);}catch(e){}
  if(getActive()===id)clearActive();
}
function renameProfile(id,name){const ps=getProfiles();const p=ps.find(x=>x.id===id);if(p){p.name=name.trim();saveProfiles(ps);}}
function changeCode(id,newCode){if(!/^\d{4,8}$/.test(newCode))return false;const ps=getProfiles();const p=ps.find(x=>x.id===id);if(p){p.code=hashCode(newCode);saveProfiles(ps);return true;}return false;}
