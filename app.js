"use strict";
/* 台灣特色景點資料：預算為每人門票＋在地小額消費估算（TWD），不含跨縣市交通與住宿 */
let ATTRACTIONS = [];
let PRESETS = {};
let FOODS = [];
let byId = {};
async function loadData(){
const res = await fetch("attractions.json",{cache:"no-cache"});
if(!res.ok) throw new Error("attractions.json HTTP "+res.status);
const data = await res.json();
ATTRACTIONS = data.attractions || [];
PRESETS = data.presets || {};
FOODS = data.foods || [];
byId = Object.fromEntries(ATTRACTIONS.map(a=>[a.id,a]));
}
function renderFoods(){
const el=document.getElementById("food-cards");
if(!el) return;
el.innerHTML = FOODS.map(f=>`<article class="mini-card food-card"><h3>${f.name}</h3><p class="card-meta">${f.where}</p><p>${f.desc}</p></article>`).join("");
}

const $ = (s, el=document) => el.querySelector(s);
let state = { days:3, plan:[[],[],[]]};

function save(){ localStorage.setItem("taiwan-trip", JSON.stringify(state));}
function load(){
try{
const raw = localStorage.getItem("taiwan-trip");
if(raw){ const s=JSON.parse(raw); if(s && Array.isArray(s.plan)) state=s;}
}catch(e){}
if(location.hash.startsWith("#trip=")){
try{
const s=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(6)))));
if(s && Array.isArray(s.plan)) state=s;
}catch(e){}
}
normalize();
}
function normalize(){
state.days = Math.min(7, Math.max(1, state.days|0 || 3));
state.plan = state.plan.slice(0,state.days).map(d=>d.filter(id=>byId[id]));
while(state.plan.length<state.days) state.plan.push([]);
}
function inPlan(id){ return state.plan.some(d=>d.includes(id));}
function mapsLink(a){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a.name+" "+a.city);}
function klookLink(a){ return "https://www.klook.com/zh-TW/search/result/?query="+encodeURIComponent(a.name);}
function kkdayLink(a){ return "https://www.kkday.com/zh-tw/product/productlist?keyword="+encodeURIComponent(a.name);}
function agodaLink(a){ return "https://www.agoda.com/zh-tw/search?q="+encodeURIComponent(a.city.replace(/[／/].*/,""));}
function dayRouteLink(ids){
const pts=ids.map(id=>byId[id]);
if(pts.length<2) return "";
const origin=pts[0].lat+","+pts[0].lng, dest=pts[pts.length-1].lat+","+pts[pts.length-1].lng;
const way=pts.slice(1,-1).map(a=>a.lat+","+a.lng).join("|");
return "https://www.google.com/maps/dir/?api=1&origin="+origin+"&destination="+dest+(way?"&waypoints="+encodeURIComponent(way):"")+"&travelmode=driving";
}
function addToPlan(id){
if(inPlan(id)) return;
const day = Number($("#add-day").value)||0;
state.plan[Math.min(day,state.days-1)].push(id);
save(); renderAll();
document.getElementById("planner").scrollIntoView({behavior:"smooth"});
}

function renderCards(){
const region=$("#filter-region").value, theme=$("#filter-theme").value, kw=$("#filter-keyword").value.trim();
const list=ATTRACTIONS.filter(a=>
(region==="全部"||a.region===region) &&
(theme==="全部"||a.themes.includes(theme)) &&
(!kw || (a.name+a.city+a.intro+a.themes.join("")).includes(kw)));
$("#result-count").textContent = `共 ${list.length} 個景點`;
$("#cards").innerHTML = list.map(a=>`
<article class="card">
<img src="${a.img}" alt="${a.alt}" loading="lazy" width="800" height="520">
<div class="card-body">
<p class="card-meta">${a.region}・${a.city}</p>
<h3>${a.name}</h3>
<p class="tags">${a.themes.map(t=>`<span>${t}</span>`).join("")}</p>
<p>${a.intro}</p>
<ul class="facts">
<li>建議停留 ${a.hours} 小時</li>
<li>預算估計 NT$ ${a.budget.toLocaleString()}</li>
<li>最佳時節：${a.season}</li>
<li>交通：${a.transport}</li>
</ul>
<div class="card-actions">
<button class="btn ${inPlan(a.id)?"btn-ghost":"btn-primary"}" data-add="${a.id}" ${inPlan(a.id)?"disabled":""}>
${inPlan(a.id)?"已加入行程":"＋ 加入行程"}</button>
<a class="btn btn-ghost" href="${mapsLink(a)}" target="_blank" rel="noopener">Google 地圖</a>
</div>
<div class="booking-links" aria-label="${a.name} 訂房與體驗連結">
<span>訂房／體驗／交通：</span>
<a href="${agodaLink(a)}" target="_blank" rel="noopener nofollow">Agoda 訂房</a>
<a href="${klookLink(a)}" target="_blank" rel="noopener nofollow">Klook 體驗</a>
<a href="${kkdayLink(a)}" target="_blank" rel="noopener nofollow">KKday 行程</a>
</div>
</div>
</article>`).join("") || `<p class="empty">找不到符合條件的景點，換個關鍵字試試。</p>`;
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToPlan(b.dataset.add)));
}

function dayTotals(ids){
return { hours: ids.reduce((s,id)=>s+byId[id].hours,0),
budget: ids.reduce((s,id)=>s+byId[id].budget,0)};
}
function renderPlanner(){
$("#trip-days").value = state.days;
$("#add-day").innerHTML = state.plan.map((_,i)=>`<option value="${i}">加入第 ${i+1} 天</option>`).join("");
let totalH=0,totalB=0;
$("#days").innerHTML = state.plan.map((ids,di)=>{
const t=dayTotals(ids); totalH+=t.hours; totalB+=t.budget;
const items = ids.map((id,ii)=>{ const a=byId[id]; return `
<li class="stop">
<img src="${a.img}" alt="${a.alt}" width="96" height="64" loading="lazy">
<div class="stop-info"><strong>${a.name}</strong>
<span>${a.city}・${a.hours} 小時・NT$ ${a.budget.toLocaleString()}</span></div>
<div class="stop-btns">
<button aria-label="上移 ${a.name}" data-move="${di}:${ii}:-1" ${ii===0?"disabled":""}>↑</button>
<button aria-label="下移 ${a.name}" data-move="${di}:${ii}:1" ${ii===ids.length-1?"disabled":""}>↓</button>
<label class="sr-only" for="mv-${di}-${ii}">移動 ${a.name} 到</label>
<select id="mv-${di}-${ii}" data-daymove="${di}:${ii}">
${state.plan.map((_,d)=>`<option value="${d}" ${d===di?"selected":""}>第${d+1}天</option>`).join("")}
</select>
<button aria-label="移除 ${a.name}" data-remove="${di}:${ii}">✕</button>
</div>
</li>`;}).join("");
return `<section class="day" aria-label="第 ${di+1} 天行程">
<h3>第 ${di+1} 天 <span class="day-total">${t.hours.toFixed(1)} 小時・NT$ ${t.budget.toLocaleString()}</span></h3>
${ids.length?`<ol class="stops">${items}</ol>`:`<p class="empty">尚未安排景點，從上方景點卡加入吧。</p>`}
${ids.length>=2?`<p class="day-route"><a class="btn btn-ghost" href="${dayRouteLink(ids)}" target="_blank" rel="noopener">🗺️ 在 Google 地圖開啟本日路線</a></p>`:""}
</section>`;
}).join("");
$("#total").textContent = `全程共 ${state.plan.flat().length} 個景點・估計 ${totalH.toFixed(1)} 小時・預算約 NT$ ${totalB.toLocaleString()}（不含跨縣市交通與住宿）`;
document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{
const [d,i]=b.dataset.remove.split(":").map(Number); state.plan[d].splice(i,1); save(); renderAll();
}));
document.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>{
const [d,i,dir]=b.dataset.move.split(":").map(Number);
const j=i+dir; [state.plan[d][i],state.plan[d][j]]=[state.plan[d][j],state.plan[d][i]];
save(); renderAll();
}));
document.querySelectorAll("[data-daymove]").forEach(sel=>sel.addEventListener("change",()=>{
const [d,i]=sel.dataset.daymove.split(":").map(Number); const nd=Number(sel.value);
if(nd!==d){ const [id]=state.plan[d].splice(i,1); state.plan[nd].push(id); save(); renderAll();}
}));
}
function renderAll(){ renderCards(); renderPlanner();}

function itineraryText(){
let out=`我的台灣旅行行程（${state.days} 天）\n`;
state.plan.forEach((ids,di)=>{
const t=dayTotals(ids);
out+=`\n估計 ${t.hours.toFixed(1)} 小時・NT$ ${t.budget.toLocaleString()}\n`;
ids.forEach((id,i)=>{ const a=byId[id];
out+=`${i+1}. ${a.name}（${a.city}）停留 ${a.hours} 小時，預算 NT$ ${a.budget}\n 交通：${a.transport}\n 地圖：${mapsLink(a)}\n`;});
if(!ids.length) out+="（未安排）\n";
});
return out;
}
function download(name, text, type){
const a=document.createElement("a");
a.href=URL.createObjectURL(new Blob([text],{type})); a.download=name; a.click();
setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

document.addEventListener("DOMContentLoaded",async()=>{
try{
await loadData();
}catch(e){
document.getElementById("cards").innerHTML='<p class="empty" role="alert">景點資料載入失敗，請重新整理頁面；若持續發生，請稍後再試。</p>';
document.getElementById("result-count").textContent="資料載入失敗";
}
load();
renderFoods();
const themes=[...new Set(ATTRACTIONS.flatMap(a=>a.themes))].sort();
$("#filter-theme").innerHTML=`<option>全部</option>`+themes.map(t=>`<option>${t}</option>`).join("");
["filter-region","filter-theme"].forEach(id=>$("#"+id).addEventListener("change",renderCards));
$("#filter-keyword").addEventListener("input",renderCards);
$("#trip-days").addEventListener("change",e=>{ state.days=Number(e.target.value); normalize(); save(); renderAll();});
document.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{
const p=PRESETS[b.dataset.preset];
state={days:p.days, plan:p.plan.map(d=>[...d])}; normalize(); save(); renderAll();
document.getElementById("planner").scrollIntoView({behavior:"smooth"});
}));
$("#btn-clear").addEventListener("click",()=>{ state.plan=state.plan.map(()=>[]); save(); renderAll();});
$("#btn-print").addEventListener("click",()=>window.print());
$("#btn-txt").addEventListener("click",()=>download("taiwan-itinerary.txt",itineraryText(),"text/plain;charset=utf-8"));
$("#btn-json").addEventListener("click",()=>download("taiwan-itinerary.json",JSON.stringify(state,null,2),"application/json"));
$("#btn-share").addEventListener("click",async()=>{
const hash="#trip="+btoa(unescape(encodeURIComponent(JSON.stringify(state))));
history.replaceState(null,"",hash);
const url=location.href;
try{ await navigator.clipboard.writeText(url); $("#share-msg").textContent="分享連結已複製！";}
catch(e){ $("#share-msg").textContent="分享連結已產生在網址列，請手動複製。";}
});
// 熱門關鍵字 chips
document.querySelectorAll("[data-kw]").forEach(b=>b.addEventListener("click",()=>{
$("#filter-keyword").value=b.dataset.kw; renderCards();
document.getElementById("attractions").scrollIntoView({behavior:"smooth"});
}));
// 深色模式
const themeBtn=$("#btn-theme");
function applyTheme(t){ document.documentElement.dataset.theme=t; themeBtn.textContent=t==="dark"?"☀️ 淺色":"🌙 深色"; themeBtn.setAttribute("aria-pressed",t==="dark");}
applyTheme(localStorage.getItem("taiwan-theme")||"light");
themeBtn.addEventListener("click",()=>{
const t=document.documentElement.dataset.theme==="dark"?"light":"dark";
localStorage.setItem("taiwan-theme",t); applyTheme(t);
});
// 回到頂部
const topBtn=$("#btn-top");
addEventListener("scroll",()=>{ topBtn.hidden=scrollY<600; },{passive:true});
topBtn.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
// 社群分享
const shareUrl=encodeURIComponent(location.origin+location.pathname);
const shareText=encodeURIComponent("島嶼慢遊｜38個台灣特色景點與免費行程規劃器");
$("#share-line").href="https://social-plugins.line.me/lineit/share?url="+shareUrl;
$("#share-fb").href="https://www.facebook.com/sharer/sharer.php?u="+shareUrl;
$("#share-x").href="https://twitter.com/intent/tweet?url="+shareUrl+"&text="+shareText;
// Leaflet 地圖
initMap();
renderAll();
});

function initMap(){
const el=document.getElementById("map");
if(!el || typeof L==="undefined" || !ATTRACTIONS.length){ if(el) el.innerHTML="<p class=\"empty\">地圖載入中或暫時無法顯示，請使用下方景點卡片與 Google 地圖連結。</p>"; return; }
const map=L.map("map",{scrollWheelZoom:false}).setView([23.7,120.95],7);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
maxZoom:18,
attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);
const bounds=[];
ATTRACTIONS.forEach(a=>{
bounds.push([a.lat,a.lng]);
const m=L.marker([a.lat,a.lng]).addTo(map);
m.bindPopup(`<strong>${a.name}</strong><br>${a.region}・${a.city}<br>停留 ${a.hours} 小時・預算約 NT$ ${a.budget.toLocaleString()}<br><button type="button" class="map-add" data-map-add="${a.id}">＋ 加入行程</button> <a href="${mapsLink(a)}" target="_blank" rel="noopener">Google 地圖</a>`);
});
map.fitBounds(bounds,{padding:[24,24]});
map.on("popupopen",e=>{
const btn=e.popup.getElement().querySelector("[data-map-add]");
if(btn) btn.addEventListener("click",()=>addToPlan(btn.dataset.mapAdd));
});
}
