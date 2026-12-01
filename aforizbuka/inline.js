const W=766;
const H=386;
const SVG_arena=document.getElementById('play-arena');
SVG_arena.setAttribute('viewBox', '0 0 '+W+' '+H);
SVG_arena.isMaxWH=true;
if(SVG_arena.isMaxWH===true){ // for the fullscreen toggler
 SVG_arena.sMaxW=W+'px';
 SVG_arena.sMaxH=H+'px';
 SVG_arena.style.maxWidth=SVG_arena.sMaxW;
 SVG_arena.style.maxHeight=SVG_arena.sMaxH;
}
const DFS=$$(SVG_arena,'defs')
const G_root=$('arena-root');
getPaint(DFS);
const G_spin=getSpin(G_root,'url(#grdBtn)',1,3,W,H,false);
G_spin.anim(true);
//$('full-screen').onclick=function(){getFS();};
$('full-screen').onclick = getFS;
FNC_fs=function(){
 if(IS_fs===true){
  document.documentElement.style.background='radial-gradient(circle at center, white 0%, white 70%, #eee8aa 100%)';
  SVG_arena.style.overflow='visible';
  if(window.innerWidth<window.innerHeight && window.innerHeight<800) showG('picTurn')
 }
 else{
  document.documentElement.style.background='';
  SVG_arena.style.overflow='hidden';
  hideG('picTurn')
 }
}
