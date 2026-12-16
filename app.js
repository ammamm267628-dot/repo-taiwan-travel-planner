"use strict";
/* 台灣特色景點資料：預算為每人門票＋在地小額消費估算（TWD），不含跨縣市交通與住宿 */
const ATTRACTIONS = [
{id:"taipei101",name:"台北101",region:"北部",city:"台北市",themes:["城市","夜景","購物"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/101%20Tower%20%28Taipei%29%2C%202005.jpg?width=1600",alt:"台北101摩天大樓矗立在台北天際線",intro:"台灣最具代表性的地標，高速電梯直達89樓觀景台，傍晚登塔可一次收藏白天、夕陽與百萬夜景。",hours:2.5,budget:600,season:"全年，傍晚至夜間最佳",transport:"捷運淡水信義線台北101／世貿站步行約5分鐘",lat:25.0339,lng:121.5645},
{id:"npm",name:"國立故宮博物院",region:"北部",city:"台北市",themes:["文化","博物館","親子"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taipei%20Taiwan%20National-Palace-Museum-04.jpg?width=1600",alt:"國立故宮博物院正館建築",intro:"收藏近70萬件中華藝術瑰寶，翠玉白菜、肉形石與毛公鼎是必看三寶，建議預留半天慢慢逛。",hours:3.5,budget:350,season:"全年，週二至週日開放",transport:"捷運士林站轉乘公車紅30、304至故宮博物院站",lat:25.1024,lng:121.5485},
{id:"longshan",name:"艋舺龍山寺",region:"北部",city:"台北市",themes:["文化","古蹟","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/2008-03-08%20Bangka%20Lungshan%20Temple%2001.jpg?width=1600",alt:"艋舺龍山寺廟宇建築與香火",intro:"1738年建成的台北信仰中心，木雕、石雕與藻井工藝精湛，周邊華西街夜市是庶民美食天堂。",hours:1.5,budget:200,season:"全年，清晨與傍晚最有氛圍",transport:"捷運板南線龍山寺站1號出口步行約3分鐘",lat:25.0372,lng:121.4999},
{id:"jiufen",name:"九份老街",region:"北部",city:"新北市瑞芳區",themes:["老街","夜景","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Jiufen%20Qingyun%20Temple%2C%20Taiwan%2C%202024.jpg?width=1600",alt:"九份山城廟宇與山海景色",intro:"山城石階、紅燈籠與茶樓交織出電影般的場景，芋圓與草仔粿必吃，入夜後燈火最迷人。",hours:3,budget:500,season:"秋冬雲霧季最有味道，傍晚點燈後最佳",transport:"台鐵瑞芳站轉乘公車788、965至九份老街站",lat:25.1099,lng:121.8452},
{id:"yangmingshan",name:"陽明山國家公園",region:"北部",city:"台北市／新北市",themes:["自然","花季","健行"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Yangmingshan%20National%20Park%2C%20Hermes%20Li%2C%2003.jpg?width=1600",alt:"陽明山國家公園山巒與草原景色",intro:"離市區最近的國家公園：春櫻、夏繡球、秋芒草，擎天崗大草原與小油坑硫磺噴氣孔一次滿足。",hours:4,budget:300,season:"2-3月櫻花、5-6月繡球花、10-11月芒草",transport:"捷運劍潭站搭公車紅5、260至陽明山站轉遊園公車",lat:25.1943,lng:121.5606},
{id:"tamsui",name:"淡水漁人碼頭",region:"北部",city:"新北市淡水區",themes:["夕陽","河岸","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Fullon%20Hotel%20Tamsui%20Fishermen%E2%80%99s%20Wharf%20and%20fishing%20boats%20-%202015.jpg?width=1600",alt:"淡水漁人碼頭漁船與港灣",intro:"情人橋、漁船與淡水河夕陽是北台灣經典畫面，老街阿給、魚丸湯吃完再來碼頭看落日。",hours:3,budget:400,season:"全年，夕陽時段最佳",transport:"捷運淡水站轉乘公車紅26至漁人碼頭站",lat:25.1833,lng:121.4300},
{id:"yehliu",name:"野柳地質公園",region:"北部",city:"新北市萬里區",themes:["自然","地質","親子"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Tourists%20around%20the%20mushroom%20rock%20named%20Queen%27s%20head%20at%20Yehliu%2020181027.jpg?width=1600",alt:"野柳女王頭蕈狀岩與遊客",intro:"女王頭、燭台石與海蝕地形是千萬年風化雕刻的傑作，沿海步道每一步都是地質教室。",hours:2,budget:250,season:"全年，避開正午烈日與東北季風大浪日",transport:"台北車站搭國光客運1815至野柳站",lat:25.2063,lng:121.6903},
{id:"taipingshan",name:"太平山國家森林遊樂區",region:"北部",city:"宜蘭縣大同鄉",themes:["自然","森林","鐵道"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taiping%20Mountain%27s%20Forest%20Railway%20Station.jpg?width=1600",alt:"太平山蹦蹦車森林鐵道車站",intro:"蹦蹦車穿梭柳杉林、見晴懷古步道雲霧繚繞，鳩之澤溫泉煮蛋是山林旅行的完美句點。",hours:5,budget:600,season:"全年，秋冬雲海機率最高",transport:"宜蘭轉運站搭國光客運1750（建議先預約）或自駕",lat:24.4986,lng:121.5350},
{id:"taichung-opera",name:"臺中國家歌劇院",region:"中部",city:"台中市西屯區",themes:["建築","文化","城市"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/National%20Taichung%20Theater%202019.jpg?width=1600",alt:"臺中國家歌劇院曲牆建築外觀",intro:"伊東豊雄設計的曲牆建築被譽為世界九大新地標，空中花園與文創市集免費參觀。",hours:2,budget:300,season:"全年，夜間燈光最美",transport:"台中捷運市政府站步行約15分鐘或搭公車至歌劇院站",lat:24.1628,lng:120.6406},
{id:"gaomei",name:"高美濕地",region:"中部",city:"台中市清水區",themes:["夕陽","自然","攝影"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Wind%20power%20generation%20in%20Gaomei%20Wetland.jpg?width=1600",alt:"高美濕地風力發電機與潮間帶",intro:"木棧道延伸進潮間帶，夕陽把水面染成金色，招潮蟹與彈塗魚是濕地的小小主人。",hours:2.5,budget:200,season:"全年，查好日落與退潮時間前往",transport:"台鐵清水站轉乘公車178、179至高美濕地站",lat:24.3119,lng:120.5489},
{id:"sunmoonlake",name:"日月潭",region:"中部",city:"南投縣魚池鄉",themes:["湖泊","自然","單車"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Nantou-County%20Taiwan%20Sun-Moon-Lake-Ropeway-02.jpg?width=1600",alt:"日月潭湖光山色與纜車",intro:"台灣最大高山湖泊，搭船遊湖、騎單車環湖步道、搭纜車俯瞰全景，清晨薄霧最夢幻。",hours:5,budget:800,season:"全年，清晨與黃昏光影最佳",transport:"高鐵台中站搭台灣好行日月潭線直達水社",lat:23.8573,lng:120.9150},
{id:"cingjing",name:"清境農場",region:"中部",city:"南投縣仁愛鄉",themes:["高山","親子","農場"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Evergreen%20grassland.jpg?width=1600",alt:"清境農場青青草原與綿羊",intro:"海拔1,750公尺的青青草原，綿羊秀、馬術秀與雲海同框，夏天避暑、冬天賞雪都適合。",hours:4,budget:500,season:"全年，夏季涼爽宜人",transport:"埔里轉運站搭南投客運往松崗方向至清境農場站",lat:24.0579,lng:121.1623},
{id:"lukang",name:"鹿港龍山寺與老街",region:"中部",city:"彰化縣鹿港鎮",themes:["古蹟","老街","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Lukang%20Longshan%20Temple%2C%20Taiwan.jpg?width=1600",alt:"鹿港龍山寺古蹟建築",intro:"一府二鹿三艋舺，龍山寺藻井與八卦門是國寶級工藝，老街蚵仔煎、牛舌餅一路吃到底。",hours:3,budget:400,season:"全年，假日老街最熱鬧",transport:"彰化火車站搭彰化客運往鹿港至鹿港站步行",lat:24.0553,lng:120.4328},
{id:"alishan",name:"阿里山國家森林遊樂區",region:"中部",city:"嘉義縣阿里山鄉",themes:["森林","日出","鐵道"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Just%20after%20sunrise%20in%20Alishan%202019.jpg?width=1600",alt:"阿里山日出雲海景色",intro:"日出、雲海、森林鐵道、神木與櫻花五奇齊聚，祝山觀日平台是台灣人一生必看一次的風景。",hours:6,budget:700,season:"3-4月櫻花季、秋冬雲海季",transport:"嘉義火車站搭台灣好行阿里山線或森林鐵路",lat:23.5100,lng:120.8050},
{id:"chihkan",name:"赤崁樓",region:"南部",city:"台南市中西區",themes:["古蹟","歷史","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Tainan%20Taiwan%20Fort-Provintia-01.jpg?width=1600",alt:"台南赤崁樓紅磚建築",intro:"荷蘭人建於1653年的普羅民遮城，九隻贔屭馱碑是鎮樓之寶，周邊是台南小吃最密集的戰區。",hours:1.5,budget:300,season:"全年，傍晚光影最美",transport:"台南火車站步行約15分鐘或搭公車至赤崁樓站",lat:22.9975,lng:120.2026},
{id:"anping",name:"安平古堡",region:"南部",city:"台南市安平區",themes:["古蹟","歷史","夕陽"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Tainan%20Taiwan%20Fort-Zeelandia-01.jpg?width=1600",alt:"安平古堡熱蘭遮城遺跡",intro:"台灣第一座城堡熱蘭遮城，老榕盤根與紅磚殘牆訴說四百年歷史，安平老街蝦捲豆花別錯過。",hours:2.5,budget:400,season:"全年，夕陽時分登瞭望台最佳",transport:"台南火車站搭公車2、99路至安平古堡站",lat:23.0015,lng:120.1608},
{id:"pier2",name:"高雄駁二藝術特區",region:"南部",city:"高雄市鹽埕區",themes:["藝術","港灣","親子"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Pier-2%20Art%20Center.jpg?width=1600",alt:"高雄駁二藝術特區倉庫與裝置藝術",intro:"舊港區倉庫變身文創聚落，大港橋旋轉開合、輕軌穿梭其間，展覽市集與港景一次收集。",hours:3,budget:400,season:"全年，週末市集最熱鬧",transport:"捷運橘線鹽埕埔站步行約5分鐘或搭輕軌至駁二大義站",lat:22.6203,lng:120.2817},
{id:"kenting",name:"墾丁鵝鑾鼻燈塔",region:"南部",city:"屏東縣恆春鎮",themes:["海岸","燈塔","自然"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Eluanbi%20Lighthouse%2C%20Kenting%20National%20Park%2C%20Pingtung%20County%2C%20Taiwan.jpg?width=1600",alt:"鵝鑾鼻燈塔與南台灣海岸",intro:"台灣最南端的白色燈塔，珊瑚礁海岸與太平洋一望無際，順遊龍磐草原與墾丁大街夜市。",hours:3,budget:500,season:"全年，冬季落山風期間注意強風",transport:"高鐵左營站搭墾丁快線至墾丁轉乘公車至鵝鑾鼻",lat:21.9022,lng:120.8523},
{id:"taroko",name:"太魯閣峽谷",region:"東部",city:"花蓮縣秀林鄉",themes:["峽谷","自然","健行"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taroko-Gorge%20Hualien%20Taiwan%20Pudu-Bridge-at-Taroko-National-Park-01.jpg?width=1600",alt:"太魯閣峽谷大理石峭壁與溪流",intro:"立霧溪切穿大理石形成的世界級峽谷，燕子口、九曲洞與砂卡礑步道震撼人心（出發前請查開放狀況）。",hours:5,budget:500,season:"全年，雨後溪水湍急時留意步道公告",transport:"花蓮火車站搭台灣好行太魯閣線",lat:24.1587,lng:121.6222},
{id:"qingshui",name:"清水斷崖",region:"東部",city:"花蓮縣秀林鄉",themes:["海岸","自然","攝影"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taiwan%202009%20CingShui%20Cliffs%20on%20SuHua%20Highway%20FRD%206762%20Pano%20Extracted.jpg?width=1600",alt:"清水斷崖峭壁直落太平洋",intro:"千公尺峭壁直插太平洋，蘇花公路最壯麗的一段，崇德與匯德觀景台是必停的拍照點。",hours:1.5,budget:200,season:"全年，晴天海水層次最分明",transport:"自駕蘇花公路或包車，觀景台設有停車場",lat:24.2167,lng:121.6833},
{id:"qixingtan",name:"七星潭",region:"東部",city:"花蓮縣新城鄉",themes:["海岸","夕陽","親子"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/QIXINGTAN%20beach%20taiwan.jpg?width=1600",alt:"七星潭礫石海灣與太平洋",intro:"月牙形礫石海灣，浪花拍打石灘的聲音療癒無比，疊石許願、看日出是花蓮人的日常浪漫。",hours:2,budget:200,season:"全年，清晨日出最受歡迎",transport:"花蓮火車站搭公車105、310至七星潭站",lat:24.0311,lng:121.6267},
{id:"sanxiantai",name:"三仙台",region:"東部",city:"台東縣成功鎮",themes:["海岸","地標","日出"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taitung-County%20Taiwan%20Sansiantai-Bridge-01.jpg?width=1600",alt:"三仙台八拱跨海步橋",intro:"八拱跨海步橋如巨龍臥海，連接離岸小島，元旦迎曙光的熱門地點，礁岩潮間帶生態豐富。",hours:2.5,budget:300,season:"全年，東北季風期間注意浪況",transport:"台東轉運站搭台灣好行東部海岸線至三仙台站",lat:23.1231,lng:121.4094},
{id:"penghu",name:"澎湖跨海大橋",region:"離島",city:"澎湖縣白沙鄉／西嶼鄉",themes:["海島","地標","美食"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Penghu%20Great%20Bridge%2020150619.jpg?width=1600",alt:"澎湖跨海大橋橫跨海面",intro:"全長2,494公尺跨越吼門水道，橋頭通樑古榕與易家仙人掌冰是經典組合，花火節期間更熱鬧。",hours:2,budget:400,season:"4-6月花火節、夏季玩水旺季",transport:"馬公市區租機車或搭公車往西嶼方向",lat:23.5889,lng:119.5486},
{id:"lanyu",name:"蘭嶼（達悟族之島）",region:"離島",city:"台東縣蘭嶼鄉",themes:["海島","文化","自然"],img:"https://commons.wikimedia.org/wiki/Special:FilePath/Lanyu%20landscape%20-%20Taiwan.jpg?width=1600",alt:"蘭嶼海岸與拼板舟文化地景",intro:"拼板舟、地下屋與飛魚文化交織的太平洋小島，環島公路每一彎都是海景，請尊重達悟族文化禮儀。",hours:8,budget:1500,season:"3-6月飛魚季、夏季海況較穩",transport:"台東富岡漁港搭船約2小時或台東機場搭小飛機",lat:22.0439,lng:121.5497}
];

const PRESETS = {
north:{label:"北台灣 3 天",days:3,plan:[["taipei101","longshan","npm"],["jiufen","yehliu"],["yangmingshan","tamsui"]]},
central:{label:"中台灣 3 天",days:3,plan:[["taichung-opera","gaomei"],["sunmoonlake"],["cingjing","lukang"]]},
south:{label:"南台灣 3 天",days:3,plan:[["chihkan","anping"],["pier2"],["kenting"]]},
east:{label:"花東 3 天",days:3,plan:[["qixingtan","taroko"],["qingshui","sanxiantai"],["lanyu"]]}
};

const $ = (s, el=document) => el.querySelector(s);
const byId = Object.fromEntries(ATTRACTIONS.map(a=>[a.id,a]));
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
</div>
</article>`).join("") || `<p class="empty">找不到符合條件的景點，換個關鍵字試試。</p>`;
document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>{
const day = Number($("#add-day").value)||0;
if(!inPlan(b.dataset.add)) state.plan[Math.min(day,state.days-1)].push(b.dataset.add);
save(); renderAll();
document.getElementById("planner").scrollIntoView({behavior:"smooth"});
}));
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

document.addEventListener("DOMContentLoaded",()=>{
load();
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
renderAll();
});
