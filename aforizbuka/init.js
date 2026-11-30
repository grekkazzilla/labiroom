// ***** init.js ***** //
var IS_lock=true;
const A_char=['а','б','в','г','д','е','ё','ж','з','и','й','к','л','м','н','о','п','р','с','т','у','ф','х','ц','ч','ш','щ','ъ','ы','ь','э','ю','я'];
let G_phrase=null;
const N_max_phrase=40;
let N_curr_phrase=undefined;
var A_unguessed=[];
for(var i=0;i<=N_max_phrase;i++) A_unguessed.push(i+'');
// the list of guessed phrases lives in afor_state now — it is restored by putState()
var A_guessed=[];
let N_efforts=3;
let N_score=0;
let S_who='';
var A_pressed=[];   // every letter the player has pressed in the current phrase
//
let IMG=[
 ['arena.png',0,0,W,H,G_root,'IMG_arena'],
 ['scull_red_eyes.png',0,41,323,252,G_root,'IMG_RedEyes'],
 ['scull_jaw_open.png',0,41,323,252,G_root,'IMG_JawOpen'],
 ['scull_red_eyes_jaw_open.png',0,41,323,252,G_root,'IMG_RedEyesJawOpen'],
];
downloadImages(
 IMG.map(r=>r[0]),
 images=>{
  const NS='http://www.w3.org/2000/svg';
  images.forEach((r,i)=>{
   if(!r){ttt('FAIL:',IMG[i][0]);return;}
   const row=IMG[i];
   const img=document.createElementNS(NS,'image');
   img.setAttribute('href',URL.createObjectURL(r.blob));
   img.setAttribute('x',row[1]);
   img.setAttribute('y',row[2]);
   img.setAttribute('width',row[3]);
   img.setAttribute('height',row[4]);
   img.style.visibility='hidden';
   row[5].appendChild(img);
   row[7]=img; // element stored back into the row
   if(row[6])window[row[6]]=img; // IMG_RedEyes etc. become globals
  });
  IMG_arena.style.visibility='visible';
  getGrd('grdPale','#fff','#eee8aa',1,1,DFS);
  var clr='url(#grdPale)';
  $$(G_spin,'path').setAttribute('fill',clr);
  $$(G_spin,'path').setAttribute('stroke',clr);
  jumpG(G_spin,462,78,true);
  G_root.appendChild(G_spin);
  //
  G_phrase=getG(G_root,320,50,1,true,'gPhrase');
  G_phrase.w=385;
  G_phrase.h=199;
  getRct(G_phrase,0,0,G_phrase.w,G_phrase.h,20,'transparent','#eee8aa',0);
  G_phrase.gInner=getG(G_phrase,0,0,1,true);
  // list of chars
  var gCharPad=getG(G_root,150,293,1,true,'gCharPad');
  var x=0;
  var y=0;
  var w=30;
  var h=35;
  var m=5;
  var c=0;
  for(var i in A_char){
   var btn=getG(gCharPad,x+(w+m)*c,y,1,true);
   getRct(btn,0,0,w,h,5,'transparent','url(#grdPale)',1);
   var txt=getTxt(A_char[i],btn,w/2,h/2-2,'#000','middle');
   txt.style.fontSize='28px';
   c++;
   if(i==16){
    x=(w+m)/2;
    y+=h+m;
    c=0;
   }
   btn.chr=A_char[i];
   btn.style.cursor='pointer';
   btn.onclick=play; // function play() in run.js
  }
  // g score
  var gScore=getG(G_root,85,310,1,true,'gScore');
  var txt=getTxt('000',gScore,0,0,'#000','middle');
  txt.style.fontSize='28px';
  // ***** init.js : three dots showing how many efforts there are left to try
  var gEffort=getG(G_root,85,350,1,true,'gEfforts');
  var txt=getTxt('',gEffort,0,0,'#000','middle');
  for(var i=0;i<3;i++){
   var spn=getSVG(txt,'tspan');
   spn.textContent='• ';
   spn.style.fontSize='35px';
  }
  // btn next
  var btn=getG(G_root,435,240,1,false,'btnNext');
  getRct(btn,0,0,150,35,5,'transparent','#eee8aa',1);
  txt=getTxt('дальше',btn,75,18,'#eee8aa','middle');
  txt.style.fontSize='28px';
  btn.onclick=run;
  btn.style.cursor='pointer';
  // turn screen pic
  var dataPic='M 11.1 0 C 8 0 5.3 1.2 3.2 3.2 C 1.2 5.2 0 8 0 11.1 L 0 92.4 C 0 95.5 1.2 98.3 3.2 100.3 C 5.2 102.3 8 103.6 11.1 103.6 L 11.5 103.6 C 11 102.2 10.8 100.6 10.8 99.1 L 10.8 87.4 L 3.2 87.4 L 3.2 12.2 L 54.6 12.2 L 54.6 42.6 L 57.8 42.6 L 57.8 11.1 C 57.8 8 56.6 5.3 54.6 3.2 C 52.6 1.2 49.8 0 46.7 0 L 11.1 0 z M 76.7 3 C 76.3 3 75.8 3.2 75.4 3.5 L 68.7 9.4 C 67.9 10.2 67.8 11.4 68.5 12.3 L 74.2 19.2 C 75 20 76.3 20.1 77.2 19.4 C 78 18.7 78.1 17.4 77.4 16.5 L 74.9 13.6 C 80.3 13.7 85.3 15.9 88.9 19.5 C 92.3 22.9 94.6 27.6 94.9 33.4 L 91.8 30.9 C 90.9 30.2 89.6 30.4 88.9 31.3 C 88.2 32.2 88.3 33.5 89.2 34.2 L 96.2 39.7 C 97.1 40.4 98.4 40.3 99.1 39.4 L 104.8 32.6 C 105.5 31.7 105.4 30.4 104.6 29.7 C 103.7 29 102.4 29.1 101.6 29.9 L 99.1 33 C 98.6 26.2 95.9 20.6 91.8 16.5 C 87.4 12.2 81.4 9.6 75 9.4 L 78.2 6.6 C 79 5.9 79.1 4.6 78.4 3.7 C 77.9 3.2 77.3 3 76.7 3 z M 32.9 48.6 C 29.8 48.6 27.1 49.8 25 51.8 C 23 53.8 21.8 56.6 21.8 59.7 L 21.8 95.3 C 21.8 98.4 23 101.1 25 103.2 C 27 105.2 29.8 106.4 32.9 106.4 L 111.8 106.4 C 114.8 106.4 117.6 105.2 119.6 103.2 C 121.6 101.2 122.9 98.4 122.9 95.3 L 122.9 59.7 C 122.9 56.6 121.7 53.9 119.6 51.8 C 117.6 49.8 114.8 48.6 111.8 48.6 L 32.9 48.6 z M 37.9 51.8 L 110.7 51.8 L 110.7 103.2 L 37.9 103.2 L 37.9 51.8 z M 30.8 72.9 C 33.4 72.9 35.4 75 35.4 77.5 C 35.4 80 33.4 82.1 30.8 82.1 C 28.3 82.1 26.3 80 26.3 77.5 C 26.3 75 28.3 72.9 30.8 72.9 z';
  var pic=getPic('picTurn',G_root,W/2-75,-150,150,100,[0.75,'url(#grdPic)','none',0],['transparent','red',0,0],false,dataPic);
  FNC_fs=function(){
   if(IS_fs===true){
    SVG_arena.style.overflow='visible';
    showG('picTurn')
   }
   else{
    SVG_arena.style.overflow='hidden';
    hideG('picTurn')
   }
  }
  // restore the saved state, or start a fresh game if there is none
  putState();
 }
);

