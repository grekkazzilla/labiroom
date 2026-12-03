document.addEventListener('DOMContentLoaded', function () {
if (window.isProd !== true) return;

 (function(m,e,t,r,i,k,a){
  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
 })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114252557', 'ym');

 ym(114252557, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});

});

/*
setInterval(function () {
 if (typeof ym === 'function' && window.IS_prod === true){
  ym(114252557, 'reachGoal', 'still_playing');
 }
}, 60000);
*/
