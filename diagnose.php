<?php
require __DIR__ . '/app/bootstrap.php';
// Diagnose für Browser-Probleme (nur DEV/TEST). Zeigt, was der Browser kann und welche Version er geladen hat.
if (is_public_release()) { http_response_code(404); exit; }
$css = 'assets/css/site.css'; $js = 'assets/js/site.js';
$server = ['css' => (string) @filemtime(SITE_ROOT . '/' . $css), 'js' => (string) @filemtime(SITE_ROOT . '/' . $js), 'mark' => DEPLOY_MARK, 'version' => SITE_VERSION, 'zeit' => date('d.m.Y H:i:s')];
?><!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Diagnose · dolinsky.ch TEST</title>
<style>
body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#F4F7F9;color:#1A1D21}main{max-width:860px;margin:0 auto;padding:32px 20px}
h1{font-size:34px;letter-spacing:-.02em;margin:0 0 6px}p.l{color:#4A525C;margin:0 0 20px}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #C9D2DA}td{padding:8px 12px;border-bottom:1px solid #E3E8EC;vertical-align:top}td:first-child{width:38%;color:#4A525C}
.ok{color:#1d7a3e;font-weight:700}.bad{color:#b3261e;font-weight:700}.warn{color:#9a6700;font-weight:700}
#bar{height:40px;margin:18px 0 6px;background:#fff;border:1px solid #C9D2DA;position:relative;overflow:hidden}#bar i{position:absolute;left:0;top:8px;width:24px;height:24px;background:#2A7FB0;will-change:transform}
button{font:inherit;font-weight:700;padding:10px 16px;border:0;background:#1A1D21;color:#fff;cursor:pointer;margin-top:14px}
</style></head><body><main>
<h1>Diagnose</h1>
<p class="l">Bitte diese Seite in dem Browser öffnen, in dem es hakt, rund 5 Sekunden warten und einen Screenshot schicken.</p>
<table id="t"></table>
<div id="bar"><i></i></div><p class="l" style="font-size:13px">Testanimation (läuft 4 Sekunden, misst die Bildrate)</p>
<button id="copy" type="button">Werte kopieren</button>
</main>
<script>
(function(){
var S=<?= json_encode($server, JSON_UNESCAPED_UNICODE) ?>;
var rows=[];var t=document.getElementById('t');
function row(k,v,c){rows.push([k,v]);var tr=document.createElement('tr');tr.innerHTML='<td></td><td'+(c?' class="'+c+'"':'')+'></td>';tr.children[0].textContent=k;tr.children[1].textContent=v;t.appendChild(tr);}
var ua=navigator.userAgent;var edge=/Edg\//.test(ua);
var bm=ua.match(/Edg\/([\d.]+)/)||ua.match(/(?:Chrome|Firefox|Version)\/([\d.]+)/);
row('Browser',(edge?'Microsoft Edge ':(navigator.brave?'Brave ':''))+(bm?bm[1]:ua));
row('Serverstand',S.version+' · '+S.mark+' · '+S.zeit);
// Welche CSS/JS-Version hat die Startseite zuletzt aus dem Cache geholt?
fetch('/',{cache:'no-store',credentials:'same-origin'}).then(function(r){return r.text();}).then(function(h){
  var m=h.match(/site\.css\?v=(\d+)/);row('Startseite liefert CSS-Version',m?m[1]:'nicht gefunden',m&&m[1]===S.css?'ok':'bad');
}).catch(function(e){row('Startseite abrufbar','nein: '+e,'bad');});
try{var cached=performance.getEntriesByType('navigation')[0];row('Diese Seite aus Cache',cached&&cached.transferSize===0?'ja':'nein');}catch(e){}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
row('Animationen reduziert (Windows-Einstellung)',rm?'JA: Film und Animationen werden gedrosselt':'nein',rm?'bad':'ok');
row('Fenster (CSS-Pixel)',innerWidth+' × '+innerHeight+' · Skalierung '+devicePixelRatio,innerWidth<1024||innerHeight<640?'warn':'ok');
row('Kino-Hero aktiv (≥ 820 × 520)',matchMedia('(min-width: 820px) and (min-height: 520px)').matches?'ja':'nein');
row('Einrasten aktiv (≥ 1024 × 640)',matchMedia('(min-width: 1024px) and (min-height: 640px)').matches?'ja':'nein');
var gpu='unbekannt',cls='warn';try{var c=document.createElement('canvas');var gl=c.getContext('webgl')||c.getContext('experimental-webgl');if(!gl){gpu='kein WebGL: Grafikbeschleunigung aus';cls='bad';}else{var d=gl.getExtension('WEBGL_debug_renderer_info');gpu=d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);cls=/SwiftShader|llvmpipe|Basic Render|Microsoft Basic|software/i.test(gpu)?'bad':'ok';}}catch(e){gpu='Fehler '+e;}
row('Grafikkarte',gpu,cls);
row('Schlanker Modus auf der Startseite',cls==='bad'?'ja: Film bleibt im Rahmen, keine Dauer-Animationen':'nein: volle Kino-Version');
var v=document.createElement('video');
row('Video H.264 (MP4)',v.canPlayType('video/mp4; codecs="avc1.640028"')||'nein');
row('Video VP9 (WebM)',v.canPlayType('video/webm; codecs="vp9"')||'nein');
if(navigator.mediaCapabilities){navigator.mediaCapabilities.decodingInfo({type:'file',video:{contentType:'video/mp4; codecs="avc1.640028"',width:1280,height:720,bitrate:3e6,framerate:30}}).then(function(r){row('MP4 flüssig/sparsam',(r.smooth?'flüssig':'nicht flüssig')+' · '+(r.powerEfficient?'Hardware':'Software'),r.smooth&&r.powerEfficient?'ok':'warn');});}
row('Datensparmodus',navigator.connection&&navigator.connection.saveData?'an':'aus');
row('Spracheinstellung',navigator.language);
// Bildrate messen
var el=document.querySelector('#bar i'),W=document.getElementById('bar').clientWidth-24,t0=null,n=0,worst=0,last=0;
function f(ts){if(!t0){t0=ts;last=ts;}var dt=ts-last;last=ts;if(n>0&&dt>worst)worst=dt;n++;var p=((ts-t0)/1000)%1;el.style.transform='translate3d('+(Math.abs(p*2-1)*W).toFixed(1)+'px,0,0)';
 if(ts-t0<4000)requestAnimationFrame(f);else{var fps=n/((ts-t0)/1000);row('Bildrate',fps.toFixed(0)+' fps · längste Pause '+worst.toFixed(0)+' ms',fps>50&&worst<60?'ok':fps>30?'warn':'bad');}}
requestAnimationFrame(f);
document.getElementById('copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(rows.map(function(r){return r[0]+': '+r[1];}).join('\n')+'\nUA: '+ua).then(function(){document.getElementById('copy').textContent='Kopiert';});};
})();
</script></body></html>
