"use strict";
const VERSION="2.0.1", KEY="cagnotte.independent.data", LOCK="cagnotte.independent.required";
const $=id=>document.getElementById(id), blank=()=>({name:"",goal:0,operations:[]});
const money=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n/100);
const validInt=n=>Number.isSafeInteger(n)&&n>=0&&n<=10000000000;
function validate(d){if(!d||typeof d.name!=="string"||d.name.length>200||!validInt(d.goal)||!Array.isArray(d.operations)||d.operations.length>10000)throw Error("Sauvegarde invalide");let ids=new Set();for(const o of d.operations){if(!o||typeof o.id!=="string"||ids.has(o.id)||typeof o.label!=="string"||!o.label.trim()||o.label.length>200||!validInt(o.amount)||o.amount===0||!["confirmed","pending"].includes(o.status))throw Error("Opération invalide");ids.add(o.id)}return d}
let data=blank(),editing=null,locked=false,storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw)data=validate(JSON.parse(raw))}catch(e){storageOK=false;$("notice").textContent="Stockage inaccessible ou données invalides. Exportez vos données avant toute modification."}
function save(next){if(locked||!storageOK)return false;try{validate(next);localStorage.setItem(KEY,JSON.stringify(next));data=next;render();return true}catch(e){alert("Enregistrement impossible : "+e.message);return false}}
function render(){const c=data.operations.filter(o=>o.status==="confirmed").reduce((s,o)=>s+o.amount,0),p=data.operations.filter(o=>o.status==="pending").reduce((s,o)=>s+o.amount,0);$("name").value=data.name;$("goal").value=(data.goal/100).toFixed(2);$("balance").textContent=money(c);$("subtitle").textContent=data.name;$("goalDisplay").textContent=money(data.goal);$("potential").textContent=money(c+p);$("progress").value=data.goal?Math.min(100,c/data.goal*100):0;$("percent").textContent=data.goal?(c/data.goal*100).toFixed(1)+" %":"Aucun objectif défini";$("remaining").textContent=data.goal?money(Math.max(0,data.goal-c)):"—";$("pending").textContent=money(p);$("history").replaceChildren();$("pendingList").replaceChildren();if(!data.operations.some(o=>o.status==="confirmed"))$("history").textContent="Aucune opération.";if(!data.operations.some(o=>o.status==="pending"))$("pendingList").textContent="Aucune opération.";for(const o of [...data.operations].reverse()){const a=document.createElement("article"),t=document.createElement("p");t.textContent=o.label+" · "+money(o.amount)+" · "+(o.status==="pending"?"En attente":"Confirmée");a.append(t);const b=(text,fn)=>{const x=document.createElement("button");x.textContent=text;x.onclick=()=>{if(!locked)fn()};a.append(x)};b("Modifier",()=>{editing=o.id;$("label").value=o.label;$("amount").value=o.amount/100;$("status").value=o.status;$("submit").textContent="Enregistrer";$("cancel").hidden=false;$("label").focus()});if(o.status==="pending")b("Confirmer",()=>save({...data,operations:data.operations.map(x=>x.id===o.id?{...x,status:"confirmed"}:x)}));b("Supprimer",()=>{if(confirm("Supprimer cette opération ?")){save({...data,operations:data.operations.filter(x=>x.id!==o.id)});clearForm()}});$(o.status==="pending"?"pendingList":"history").append(a)}}
function clearForm(){editing=null;$("form").reset();$("submit").textContent="Ajouter à la cagnotte";$("cancel").hidden=true}
$("name").onchange=()=>save({...data,name:$("name").value.trim()});$("goal").onchange=()=>save({...data,goal:Math.round(Number($("goal").value)*100)});$("cancel").onclick=clearForm;
$("form").onsubmit=e=>{e.preventDefault();const o={id:editing||crypto.randomUUID(),label:$("label").value.trim(),amount:Math.round(Number($("amount").value)*100),status:$("status").value};if(save({...data,operations:editing?data.operations.map(x=>x.id===editing?o:x):[...data.operations,o]}))clearForm()};
$("export").onclick=()=>{const blob=new Blob([JSON.stringify({schema:1,...data},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="cagnotte-sauvegarde.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("import").onclick=()=>$("file").click();$("file").onchange=async()=>{try{const f=$("file").files[0];if(!f)return;if(f.size>5000000)throw Error("Fichier trop volumineux");const d=JSON.parse(await f.text());if(d.schema!==1)throw Error("Format inconnu");const next=validate({name:d.name,goal:d.goal,operations:d.operations});if(confirm("Remplacer les données actuelles par cette sauvegarde ?")){if(save(next))clearForm()}}catch(e){alert(e.message)}finally{$("file").value=""}};
$("reset").onclick=()=>{if(confirm("Effacer définitivement toutes les opérations, le nom et l’objectif ?")){if(save(blank()))clearForm()}};
function newer(a,b){const x=a.split(".").map(Number),y=b.split(".").map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]}return false}
function block(v){locked=true;try{localStorage.setItem(LOCK,v)}catch{}$("main").hidden=true;$("main").inert=true;$("update").hidden=false;$("latest").textContent="v"+v}
let checking=false;
async function check(){
 if(checking)return;checking=true;
 const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),10000);
 try{
 const r=await fetch("./version.json?t="+Date.now(),{cache:"no-store",signal:controller.signal});
 if(!r.ok)throw Error("HTTP "+r.status);
 const v=(await r.json()).version;
 if(typeof v!=="string"||!/^\d+\.\d+\.\d+$/.test(v))throw Error("Version invalide");
 if(newer(v,VERSION)){const old=localStorage.getItem(LOCK);block(old&&newer(old,v)?old:v)}
 if(!locked)$("notice").textContent=storageOK?"":$("notice").textContent;
 }catch(e){if(locked)$("updateNotice").textContent="Vérification indisponible. Réessayez avec Internet.";else if(storageOK)$("notice").textContent="Vérification des mises à jour indisponible. Nouvelle tentative automatique."}
 finally{clearTimeout(timer);checking=false}
}
try{const required=localStorage.getItem(LOCK);if(required&&newer(required,VERSION))block(required);else localStorage.removeItem(LOCK)}catch{}
$("refresh").onclick=async()=>{
 const button=$("refresh");button.disabled=true;$("updateNotice").textContent="Actualisation…";
 try{
 if(!navigator.onLine)throw Error("Connexion Internet nécessaire.");
 if("serviceWorker" in navigator){
 await Promise.race([navigator.serviceWorker.getRegistration().then(reg=>reg&&reg.update()).catch(()=>{}),new Promise(resolve=>setTimeout(resolve,8000))]);
 }
 location.replace("./?update="+Date.now());
 }catch(e){$("updateNotice").textContent=e.message;button.disabled=false}
 setTimeout(()=>{button.disabled=false;$("updateNotice").textContent="Si la mise à jour ne démarre pas, réessayez.";},10000);
};
render();check();setInterval(check,30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)check()});window.addEventListener("online",check);window.addEventListener("focus",check);if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});

$("settings").onclick=()=>{$("settingsPanel").hidden=false};$("closeSettings").onclick=()=>{$("settingsPanel").hidden=true};
