import json
pub=open('../public-site/index.html').read()
i=pub.index('<script>')
pub=pub[:i]+'<script>\n'+open('pub.js').read()+'\n</script></body></html>\n'
pub=pub.replace('<input id="ep" placeholder="Phone" inputmode="tel">','<input id="ep" placeholder="Phone" inputmode="tel"><input id="ee" placeholder="Email (optional)" type="email">')
adm=open('admin.html').read()
J=lambda s: json.dumps(s).replace('<','\\u003c')
shell='''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Nilam Realty – Live Demo</title>
<style>
html,body{margin:0;height:100%}
body{display:flex;flex-direction:column;background:#0b1511;font:14px system-ui,-apple-system,"Segoe UI",sans-serif}
#bar{display:flex;gap:6px;align-items:center;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0b1511;color:#a9c4b7;flex-wrap:wrap}
#bar b{color:#fff;margin-right:8px}
#bar button{background:transparent;color:#cfe3d8;border:1px solid #3e7561;border-radius:16px;padding:4px 14px;cursor:pointer;font:inherit}
#bar button.on{background:#1f6f50;color:#fff;border-color:#1f6f50}
iframe{flex:1;min-height:0;width:100%;border:0;background:#fff}
</style></head><body>
<div id="bar"><b>Nilam Realty demo</b><button id="bp">Public website</button><button id="ba">Admin console</button></div>
<iframe id="pub" title="Public website"></iframe><iframe id="adm" title="Admin console" hidden></iframe>
<script>
var PUB=__PUB__,ADM=__ADM__;
var NX=window.NX={state:"loading",props:[],leads:[],gp:false,subs:[],db:null,
on:function(f){this.subs.push(f);f()},
emit:function(){this.subs.forEach(function(f){try{f()}catch(x){}})},
add:function(c,o){return NX.db?NX.db.collection(c).add(o):Promise.reject({message:"offline"})},
upd:function(c,id,o){return NX.db?NX.db.collection(c).doc(id).update(o):Promise.reject({message:"offline"})},
del:function(c,id){return NX.db?NX.db.collection(c).doc(id).delete():Promise.reject({message:"offline"})}};
function rows(s){return s.docs.map(function(d){var o=d.data();o.id=d.id;return o})}
(async function(){var db=null;
try{db=window.claude?await window.claude.use("db"):null}catch(x){}
if(!db){NX.state="off";NX.emit();return}
NX.db=db;NX.state="live";
db.collection("properties").onSnapshot(function(s){NX.props=rows(s);NX.gp=true;NX.emit()},function(){NX.gp=true;NX.emit()});
db.collection("leads").onSnapshot(function(s){NX.leads=rows(s);NX.emit()},function(){});
NX.emit()})();
document.getElementById("pub").srcdoc=PUB;document.getElementById("adm").srcdoc=ADM;
function go(){var a=location.hash=="#admin";
document.getElementById("pub").hidden=a;document.getElementById("adm").hidden=!a;
document.getElementById("bp").className=a?"":"on";document.getElementById("ba").className=a?"on":""}
document.getElementById("bp").onclick=function(){location.hash="public"};
document.getElementById("ba").onclick=function(){location.hash="admin"};
window.addEventListener("hashchange",go);go();
</script></body></html>
'''
open('../live-demo/index.html','w').write(shell.replace('__PUB__',J(pub)).replace('__ADM__',J(adm)))
