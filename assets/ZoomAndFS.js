// *****ZoomAndFS.js : full screen toggle

/* this line should be inserted in the css file for the svg.fs class:  
svg.fs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:100vw;height:100dvh;margin:0 !important;}
header,main,footer,#play-arena{transition:opacity .2s ease;}
*/

/* OLD VERSION
IS_fs=false;
let FNC_fs=function(){}
function getFS(){
 window.scrollTo(0, 0);
 IS_fs=true;
 document.body.insertBefore(SVG_arena,$$(document,'header'));
 setTimeout(function(){
  const elem=document.documentElement;
  if(elem.requestFullscreen){elem.requestFullscreen();}
  else if(elem.webkitRequestFullscreen){elem.webkitRequestFullscreen();}
  else if(elem.msRequestFullscreen){elem.msRequestFullscreen();}
  window.scrollTo({top:0,behavior:'auto'});
 },10);
}
document.addEventListener('fullscreenchange',()=>{
 const arr=[...document.querySelectorAll('header,main,footer')].filter(el=>el!==undefined);
 if(document.fullscreenElement){
  arr.forEach(el=>{if(el)el.style.display='none'});
  SVG_arena.classList.add('fs');
  SVG_arena.style.width='';    // ← remove so that
  SVG_arena.style.height='';   // ← class .fs takes over control
  document.body.style.height='95vh';
  document.body.style.padding='0';
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  IS_fs=true;
 }
 else{
  var eMain=document.getElementsByTagName('main')[0];
  arr.forEach(el=>{if(el)el.style.display=''});
  SVG_arena.classList.remove('fs');
  if(SVG_arena.isMaxWH===true){
   SVG_arena.style.maxWidth=SVG_arena.sMaxW;
   SVG_arena.style.maxHeight=SVG_arena.sMaxH;
  }
  document.body.style.height='';
  document.body.style.padding='10px';
  $('game-board').insertBefore(SVG_arena,$('full-screen'));
  IS_fs=false;
 }
 FNC_fs();
});*/

IS_fs=false;
let FNC_fs=function(){}

function getFS(){
  //window.scrollTo(0,0);
  setTimeout(function(){
    const elem=document.documentElement;
    if(elem.requestFullscreen){elem.requestFullscreen();}
    else if(elem.webkitRequestFullscreen){elem.webkitRequestFullscreen();}
    else if(elem.msRequestFullscreen){elem.msRequestFullscreen();}
  },100);
}

document.addEventListener('fullscreenchange',()=>{
 const arr=[...document.querySelectorAll('header,main,footer')];
 if(document.fullscreenElement){
  arr.forEach(el=>{if(el)el.style.opacity='0'});
  SVG_arena.style.opacity='0';
  setTimeout(()=>{
   document.body.insertBefore(SVG_arena,$$(document,'header'));
   arr.forEach(el=>{if(el){el.style.display='none';el.style.opacity=''}});
   SVG_arena.classList.add('fs');
   SVG_arena.style.width='';
   SVG_arena.style.height='';
   document.body.style.height='95vh';
   document.body.style.padding='0';
   document.documentElement.style.overflow='hidden';
   IS_fs=true;
   requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     SVG_arena.style.opacity='1';
     FNC_fs();
   }));
  },200);
 }
 else{
  SVG_arena.style.opacity='0';
  setTimeout(()=>{
   arr.forEach(el=>{if(el){el.style.display='';el.style.opacity='0'}});
   SVG_arena.classList.remove('fs');
   if(SVG_arena.isMaxWH===true){
    SVG_arena.style.maxWidth=SVG_arena.sMaxW;
    SVG_arena.style.maxHeight=SVG_arena.sMaxH;
   }
   document.body.style.height='';
   document.body.style.padding='10px';
   document.documentElement.style.overflow='';
   $('game-board').insertBefore(SVG_arena,$('full-screen'));
   IS_fs=false;
   requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     arr.forEach(el=>{if(el)el.style.opacity=''});
     SVG_arena.style.opacity='1';
     FNC_fs();
   }));
  },200);
 }
});

// ***** ZoomAndFS.js : zoom
function setZoom(){
 if(typeof SVG_arena==='undefined' || !SVG_arena) return; // SVG ещё не в DOM
 if(IS_fs===false){
  //var wPage=document.documentElement.clientWidth-20;
  //var hPage=document.documentElement.clientHeight;
  var wPage=window.innerWidth-20;
  if(wPage>700) wPage=700;
  var hPage=window.innerHeight;
  var zWidth=wPage/W;
  var zHeight=hPage/H;
  //if(zWidth>zHeight) Z=zHeight;
  //else if(zWidth<zHeight) Z=zWidth;
  Z=Math.min(zWidth,zHeight);
  SVG_arena.setAttribute('width',wPage);
  SVG_arena.setAttribute('height',hPage);
  SVG_arena.style.width=W*Z+'px';
  SVG_arena.style.height=H*Z+'px';
  G_root.setAttribute('transform','scale('+Z+')');
  SVG_arena.setAttribute('viewBox', '0 0 '+W*Z+' '+H*Z);
 }
}
/*window.addEventListener('load',function(){
 document.body.onorientationchange=function(){setZoom();}
 document.body.onresize=function(){setZoom();}
});*/
//window.addEventListener('resize',setZoom);
//window.addEventListener('orientationchange',setZoom);

// ***** DrawSVG.js : zoom listeners
var t;
function queueZoom(){
 setZoom();                 // reacting instantly
 clearTimeout(t);
 t=setTimeout(setZoom,50); // controlling once again for a screen orientation change
}
window.addEventListener('resize',queueZoom);
if(typeof ResizeObserver!=='undefined'){
 new ResizeObserver(queueZoom).observe(document.documentElement);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setZoom);
else setZoom(); // if the ext script is sourced in the end of the <body>
