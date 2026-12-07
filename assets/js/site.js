// Keep the native disclosure navigation keyboard-accessible and close other menus.
const menus=[...document.querySelectorAll('.nav-group')];
menus.forEach(menu=>menu.addEventListener('toggle',()=>{if(menu.open)menus.forEach(other=>{if(other!==menu)other.open=false;});}));
document.addEventListener('click',e=>{menus.forEach(m=>{if(!m.contains(e.target))m.open=false;});});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=menus.find(x=>x.open);if(m){m.open=false;m.querySelector('summary').focus();}}});
