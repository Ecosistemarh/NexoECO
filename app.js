'use strict';
// Set only after the authorized GOCSA Apps Script web deployment is verified.
// The URL is a navigation destination, not a secret and not an authentication credential.
const WEB_APP_URL='https://script.google.com/a/macros/gocsa.com.mx/s/AKfycbxwG3XzfIntBnQ3ytpHn6_vz5OLL4zHRhhLITEGgywsX5959dozhPWU70Tdpamz616o/exec';
const link=document.getElementById('open'),status=document.getElementById('status'),install=document.getElementById('install');
function allowedUrl(s){try{const u=new URL(s);return u.origin==='https://script.google.com' && /^\/a\/macros\/gocsa\.com\.mx\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash}catch{return false}}
if(allowedUrl(WEB_APP_URL)){link.href=WEB_APP_URL;link.removeAttribute('aria-disabled');status.textContent='Accede con tu cuenta de GOCSA.'}else {link.addEventListener('click',e=>e.preventDefault());status.textContent='Acceso pendiente de configuración.'}
let installPrompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;install.hidden=false});
install.addEventListener('click',async()=>{if(!installPrompt)return;const ask=installPrompt;installPrompt=null;install.hidden=true;await ask.prompt()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});

// Keep the branded landing page in ordinary browsers so users can install it.
// An installed web app opens the authenticated chat directly.
function openedAsInstalledApp(){
 return navigator.standalone===true||(
  typeof window.matchMedia==='function'&&window.matchMedia('(display-mode: standalone)').matches
 );
}
function installVisit(){
 return !openedAsInstalledApp();
}
function returnedByHistory(){
 try{return performance.getEntriesByType('navigation')[0]?.type==='back_forward'}catch{return false}
}
let autoStarted=false;
const installHelp=document.getElementById('install-help');
function openChatOnLaunch(){
 if(!allowedUrl(WEB_APP_URL))return false;
 if(installVisit()){
  installHelp.hidden=true;status.textContent='Para instalar: añade esta pantalla a Inicio antes de abrir el chat.';
  return false;
 }
 if(autoStarted||returnedByHistory())return false;
 autoStarted=true;status.textContent='Conectando con Nexo…';
 // Same-origin detection is not required. Keep a manual fallback if the OS prevents navigation.
 try{window.location.replace(WEB_APP_URL);return true}catch{
  status.textContent='Accede con tu cuenta de GOCSA.';return false;
 }
}
openChatOnLaunch();
