"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const html = document.documentElement;
const icons = {
  tv:'<rect x="2" y="4" width="20" height="14" rx="2.5"/><path d="M8 21h8M12 18v3"/>',
  star:'<path d="M12 2.7 15 8.6l6.5 1-4.7 4.5 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4-4.7-4.5 6.5-1z"/>',
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  add:'<path d="M20 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7M7 3v4m9-4v4M3 10h17m-2 4v8m-4-4h8"/>',
  bookmark:'<path d="M5.5 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.5 5.5 21z"/>',
  winter:'<path d="M12 2v20M3.34 7l17.32 10m0-10L3.34 17M9 3.5 12 6l3-2.5M9 20.5l3-2.5 3 2.5M3 10.5l4-1.4-.7-3.8m11.4 13.4-.7-3.8 4-1.4M3 13.5l4 1.4-.7 3.8M17.7 5.3 17 9.1l4 1.4"/>',
  spring:'<path d="M12 6C9-2 2 5 7 9c-9-1-6 8 0 6-5 6 3 11 5 3 2 8 10 3 5-3 6 2 9-7 0-6 5-4-2-11-5-3Z"/><circle cx="12" cy="12" r="2"/>',
  summer:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  autumn:'<path d="M5 19C-1 9 10 6 21 3c0 11-5 22-16 16Zm-3 3 13-12"/>',
  moon:'<path d="M20.6 14.3A9.1 9.1 0 1 1 9.7 3.4a8 8 0 0 0 10.9 10.9Z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  sliders:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.2"/><circle cx="15" cy="17" r="2.2"/>',
  sort:'<path d="M7 4v16m-4-4 4 4 4-4M12 5h9m-9 5h6m-6 5h3"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" stroke-width="2.1"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l4 2.5"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.3"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 13 5 5L20 6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  link:'<path d="M9 15l6-6m-5-2 2-2a5 5 0 1 1 7 7l-2 2m-3 3-2 2a5 5 0 1 1-7-7l2-2"/>'
};
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[key]+'</svg>'}
$$("[data-icon]").forEach(el=>el.outerHTML=icon(el.dataset.icon));
const colors = {"Artificial Intelligence":"#4071e5","Machine Learning":"#8a57dd","Computer Vision":"#0aa28c",NLP:"#995ad9",Robotics:"#e47935","Data Mining":"#db5298",Systems:"#1683cd",Security:"#d8505a","Software Engineering":"#5970b8",Theory:"#4a9466",Databases:"#3478a2","Information Retrieval":"#bb6e1a",HCI:"#bf588f",Graphics:"#3469cc",Multimedia:"#a261be"};
const areas=Object.keys(colors);
const seasons=["winter","spring","summer","autumn"];
const zones={IST:["Asia/Kolkata","India Standard Time","UTC+5:30"],Local:[Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC","Device local time",""],UTC:["UTC","Coordinated Universal Time","UTC+0"],AoE:["Etc/GMT+12","Anywhere on Earth","UTC−12"],PT:["America/Los_Angeles","Pacific Time","US"],ET:["America/New_York","Eastern Time","US"],CET:["Europe/Paris","Central European Time","Paris"],JST:["Asia/Tokyo","Japan Standard Time","UTC+9"]};
function read(key,fallback){try{return JSON.parse(localStorage.getItem("drisha."+key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem("drisha."+key,JSON.stringify(value));return true}catch{return false}}
function choice(key,allowed,def){let v=read(key,def);return allowed.includes(v)?v:def}
const saved=new Set(read("saved",[]));
let season=choice("season",["auto",...seasons],"auto"),dark=read("dark",false);
let zone=choice("zone",Object.keys(zones),"IST"),layout=choice("layout",["grid","list"],"grid");
const getTab=()=>["saved","calendar"].includes(location.hash.slice(1))?location.hash.slice(1):"deadlines";
let tab=getTab(),area="",days="",country="",stage="",showPast=false,savedOnly=false;
let onlyStars=false,watchOpen=false;
let month="",visibleEvents=[],toastTimer,updateAt=0;
const modal=$("#modal"),result=$("#result"),dayMs=86400000;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const pad=n=>String(n).padStart(2,"0");
const clean=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const fmt=(date,opts,tz="UTC")=>new Intl.DateTimeFormat("en-US",{timeZone:tz,...opts}).format(new Date(date));
const fullDate=d=>fmt(d,{month:"short",day:"numeric",year:"numeric"});
function isoDay(ms){
  const a=new Intl.DateTimeFormat("en-CA",{timeZone:zones[zone][0],year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(ms);
  const parts=Object.fromEntries(a.map(p=>[p.type,p.value]));
  return [parts.year,parts.month,parts.day].join("-");
}
function dayOf(e){return e.bare?e.date:isoDay(e.ms)}
function exact(e,year=false){
  if(e.bare)return (year?fullDate(e.date):fmt(e.date,{month:"short",day:"numeric"}))+" · Time TBA";
  const tz=zones[zone][0], d=fmt(e.ms,{month:"short",day:"numeric",...(year?{year:"numeric"}:{})},tz);
  return d+" · "+fmt(e.ms,{hour:"numeric",minute:"2-digit",hour12:true},tz)+" "+(zone==="Local"?"local":zone==="CET"&&fmt(e.ms,{timeZoneName:"shortOffset"},tz).includes("GMT+2")?"CEST":zone);
}
function original(e){
  if(e.bare)return "Cutoff time not announced";
  const offset=e.date.slice(19),name={"+00:00":"UTC","-12:00":"AoE (UTC−12)","-08:00":"Pacific (UTC−8)","+02:00":"Vienna (UTC+2)"}[offset]||offset;
  return fullDate(e.date.slice(0,10))+" · "+e.date.slice(11,e.date.slice(17,19)==="00"?16:19)+" "+name;
}
function range(c){
  if(!c.start)return "Dates TBA";
  const from=fmt(c.start,{month:"short",day:"numeric"}), same=c.start.slice(0,7)===c.end.slice(0,7);
  return from+"–"+(same?parseInt(c.end.slice(-2)):fmt(c.end,{month:"short",day:"numeric"}))+", "+c.end.slice(0,4);
}
for(const c of conferences){
  c.country=c.city.split(", ").at(-1);
  c.search=clean([nameOf(c),c.name,c.city,c.area,c.keywords,c.star?"A*":""].join(" "));
}
const countries=[...new Set(conferences.map(c=>c.country))].sort();
const areaName=a=>a==="Artificial Intelligence"?"AI":a;
function applyTheme(){
  let active=season==="auto"?seasons[Math.floor(((new Date().getMonth()+1)%12)/3)]:season;
  html.dataset.season=active;
  html.classList.toggle("dark",!!dark);
  $("#season").innerHTML=icon(active)+cap(active)+icon("down");
  $("#season").setAttribute("aria-label","Season: "+cap(active)+(season==="auto"?" (automatic)":""));
  $("#theme").innerHTML=icon(dark?"summer":"moon");
  $("#theme").title="Use "+(dark?"light":"dark")+" mode";
  $("#theme").setAttribute("aria-label",$("#theme").title);
  $('meta[name="theme-color"]').content=getComputedStyle(document.body).backgroundColor;
}
function toast(msg){
  const t=$("#toast");clearTimeout(toastTimer);t.textContent=msg;t.classList.add("show");
  toastTimer=setTimeout(()=>t.classList.remove("show"),2800);
}
function badge(c){return '<span class="tag" style="--color:'+colors[c.area]+'">'+c.area+'</span>'}
function meta(c){return '<div class="meta"><span>'+icon("pin")+c.city+'</span><span>'+icon("calendar")+range(c)+'</span></div>'}
function book(c){
  let on=saved.has(c.key),title=on?"Remove "+nameOf(c)+" from saved":"Save "+nameOf(c);
  return `<button class="icon-btn bookmark" data-book="${c.index}" aria-label="${title}" title="${title}" aria-pressed="${on}">${icon("bookmark")}</button>`;
}
function countdown(e,now){
  if(now>=e.ms)return "Closed";
  if(e.bare)return "Date only";
  const diff=Math.ceil((e.ms-now)/1000);
  return Math.floor(diff/86400)+"d "+pad(Math.floor(diff/3600)%24)+"h "+pad(Math.floor(diff/60)%60)+"m "+pad(diff%60)+"s";
}
function clocks(){
  const now=Date.now();
  $$("[data-clock]").forEach(el=>{
    const c=conferences[+el.dataset.clock],e=shown(c),diff=e.ms-now;
    el.textContent=countdown(e,now);
    el.parentNode.className="time "+(diff<=0||e.bare?"over":diff<=10*dayMs?"urgent":diff<=21*dayMs?"soon":"");
  });
}
const shown=c=>stage==="Paper"||$("#sort").value==="paper"?c.paper:c.next;
function card(c){
  const e=shown(c);
  const note=c.late?" · "+c.rounds[e.round][0].label+" closed":"";
  return `<article class="card">
    <div class="head">${stamp(c)}<div class="identity">
      <h2><button data-open="${c.index}" aria-label="View ${nameOf(c)} deadlines">${nameOf(c)}</button></h2>
      ${badge(c)}${rankBadge(c)}</div>${book(c)}</div>
    <p class="desc">${c.name}</p>
    ${meta(c)}
    <div class="bottom"><div>
      <div class="time">${icon("clock")}<span data-clock="${c.index}"></span></div>
      <div class="due">${e.label} · ${exact(e,true)}${note}</div>
    </div><button class="icon-btn add" data-add="${c.index}" aria-label="Add ${nameOf(c)} deadlines to calendar" title="Add deadlines to calendar">${icon("add")}</button></div>
  </article>`;
}
function watchCard(c){
  const extra=c.next?c.next.label+" · "+exact(c.next):c.closedOn?"Closed "+fullDate(c.closedOn)+" AoE":c.status==="pending"?"Awaiting the official call":"Check the official call";
  return `<article class="card watch-card">
    <div class="head">${stamp(c)}<div class="identity">
      <h2><button data-open="${c.index}" aria-label="View ${nameOf(c)} deadlines">${nameOf(c)}</button></h2>
      ${badge(c)}${rankBadge(c)}</div>${book(c)}</div>
    <p class="desc">${c.name}</p>${meta(c)}
    <div class="bottom"><div><strong>${watchState(c)}</strong><div class="due">${extra}</div></div>
    ${c.next?'<button data-add="'+c.index+'" class="icon-btn add" aria-label="Add '+c.id+' '+c.next.label+' to calendar">'+icon("add")+'</button>':""}</div>
  </article>`;
}
function renderWatch(watch,expanded){
  const box=$("#watch");
  box.hidden=!watch.length;
  if(box.hidden){box.innerHTML="";return}
  const preview=watch.slice(0,2).map(c=>`<button data-open="${c.index}" class="watch-item">${stamp(c)}<span><b>${nameOf(c)}</b><small>${watchState(c)}</small></span></button>`).join("");
  box.innerHTML=`<div class="watch-bar"><h2>${icon("star")} A* watchlist</h2>
    ${expanded?"":preview}
    ${expanded?"":`<button id="toggle-watch" aria-expanded="${watchOpen}" aria-controls="watch-cards">${watchOpen?"Collapse":"View all "+watch.length}${icon("down")}</button>`}
  </div><div class="${layout}" id="watch-cards" ${expanded||watchOpen?"":"hidden"}>${expanded||watchOpen?watch.map(watchCard).join(""):""}</div>`;
}
function updateCount(){
  $("#saved-count").hidden=!saved.size;
  $("#saved-count").textContent=saved.size;
}
function toggleBook(c){
  const on=!saved.has(c.key);
  if(on)saved.add(c.key);else saved.delete(c.key);
  const stored=save("saved",[...saved]);
  updateCount();
  if(tab==="saved"||savedOnly)render();
  $$('[data-book="'+c.index+'"]').forEach(btn=>{btn.outerHTML=book(c)});
  toast(stored?nameOf(c)+(on?" saved":" removed from saved"):"Browser storage is off. Changes will last for this visit.");
}
function renderArea(){
  const width=$("#areas").clientWidth-98;
  const n=window.innerWidth<=720?7:width>=1160?8:width>=1060?7:width>=947?6:width>=819?5:width>=720?4:3;
  $("#search").placeholder=window.innerWidth<=850?"Search conferences or topics…":"Search conferences, topics, or locations…";
  const list=["",...areas.slice(0,n)];
  if(!list.includes(area))list[list.length-1]=area;
  $("#areas").innerHTML=list.map(a=>`<button class="chip" data-area="${a}" aria-pressed="${area===a}">${a?'<span class="dot" style="--color:'+colors[a]+'"></span>'+areaName(a):"All areas"}</button>`).join("")+
    '<button class="chip rank-filter" aria-pressed="'+onlyStars+'" id="only-stars" title="Only ICORE 2026 A* conferences">'+icon("star")+'A* only</button>'+
    '<button class="chip" id="more" aria-haspopup="dialog">More '+icon("down")+'</button>';
}
function render(){
  const now=Date.now(),query=clean($("#search").value);
  conferences.forEach(c=>selectRound(c,now));
  updateAt=Math.min(...conferences.flatMap(c=>c.events.map(e=>e.ms)).filter(t=>t>now),now+30*60*1000);
  const upcoming=conferences.filter(c=>!c.status&&!c.closed).length;
  const count=tab==="saved"?conferences.filter(c=>saved.has(c.key)).length:upcoming;
  $("#upcoming").textContent=count+(tab==="saved"?" saved":" upcoming")+" conference"+(count===1?"":"s");
  $("#zone").innerHTML=icon("globe")+(zone==="Local"?"Local time":zone+" ("+zones[zone][2]+")")+icon("down");
  updateCount();
  $$("nav a").forEach(el=>el.dataset.tab===tab?el.setAttribute("aria-current","page"):el.removeAttribute("aria-current"));
  $("#headline").textContent={deadlines:"Conference Deadlines",calendar:"Deadline Calendar",saved:"Saved Conferences"}[tab];
  document.title=$("#headline").textContent+" · Drisha Labs";
  $("#view-tools").hidden=tab==="calendar";
  $("#export").hidden=tab!=="calendar";
  $$("[data-view]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===layout));
  renderArea();
  const filters={country,stage,days:days?"Next "+days+" days":"",showPast:showPast?"Include closed":"",savedOnly:savedOnly&&tab!=="saved"?"Saved only":""};
  const active=Object.entries(filters).filter(([,value])=>value);
  $("#filter-count").hidden=!active.length;
  $("#filter-count").textContent=active.length;
  $("#active-filters").innerHTML=active.map(([k,v])=>`<button data-reset="${k}">${v} ${icon("close")}</button>`).join("");
  const matches=c=>(!onlyStars||c.star)&&(!area||area===c.area)&&(!country||country===c.country)&&
     (!(tab==="saved"||savedOnly)||saved.has(c.key))&&(!query||query.split(/\s+/).every(word=>c.search.includes(word)));
  const matchDeadline=e=>(!stage||(stage==="Paper"?e.label==="Paper":["Registration","Enrollment","Abstract"].includes(e.label)))&&(!days||e.ms>=now&&e.ms<=now+Number(days)*dayMs);
  const confs=conferences.filter(matches);
  const watching=confs.filter(c=>c.status&&(!days&&!stage||c.next&&matchDeadline(c.next)));
  renderWatch(tab==="calendar"?[]:watching,!!(query||area||country||days||stage||savedOnly||tab==="saved"));
  let items=confs.filter(c=>!c.status&&(showPast||tab==="saved"||!c.closed)&&matchDeadline(shown(c)));
  const sort=$("#sort").value;
  items.sort((a,b)=>sort==="name"?a.id.localeCompare(b.id):sort==="event"?a.start.localeCompare(b.start):Number(a.closed)-Number(b.closed)||shown(a).ms-shown(b).ms||a.id.localeCompare(b.id));
  result.className=tab==="calendar"?"":layout;
  if(tab==="calendar"){
    visibleEvents=confs.flatMap(c=>c.events).filter(e=>matchDeadline(e)&&(showPast||e.ms>now)).sort((a,b)=>a.ms-b.ms);
    renderCalendar();
  }else{
    result.innerHTML=items.length?items.map(card).join(""):watching.length?"":empty();
    const total=items.length+watching.length;$("#status").textContent=total+" matching conference"+(total===1?"":"s");
    clocks();
  }
}
function empty(){
  const unsaved=tab==="saved"&&!saved.size;
  const expired=tab==="deadlines"&&!conferences.some(c=>!c.closed)&&!showPast;
  return `<div class="empty">${icon(unsaved?"bookmark":"search")}<h2>${unsaved?"Save your first conference":expired?"No upcoming deadlines":"No matching conferences"}</h2>
  <p>${unsaved?"Select a bookmark on a conference card to keep it here on this device.":expired?"View previous calls and check the official sites for new dates.":"Try a different search or clear the selected filters."}</p>
  <button class="action" data-empty="${unsaved?"browse":expired?"past":"reset"}">${unsaved?"Browse conferences":expired?"Show past deadlines":"Clear search and filters"}</button></div>`;
}

function renderCalendar(){
  const today=isoDay(Date.now());
  if(!month)month=(visibleEvents.find(e=>e.ms>Date.now())?dayOf(visibleEvents.find(e=>e.ms>Date.now())):today).slice(0,7);
  const first=new Date(month+"-01T00:00:00Z");
  const title=fmt(first,{month:"long",year:"numeric"});
  const offset=(first.getUTCDay()+6)%7;
  const end=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
  const events=visibleEvents.filter(e=>dayOf(e).slice(0,7)===month);
  const year=month.slice(0,4);
  const eventButton=(e,mobile=false)=>{
    const c=conferences[e.conf];
    return `<button class="day-event" style="--color:${colors[c.area]}" data-open="${c.index}" title="${nameOf(c)} · ${e.label} · ${exact(e,true)}">
      ${mobile?'<strong>'+fmt(dayOf(e),{month:"short",day:"numeric"})+'</strong>':""}
      <span><b>${c.id}${c.start.slice(0,4)!==year?" "+c.start.slice(0,4):""}</b> ${e.label}${mobile&&!e.bare?" · "+exact(e).split(" · ")[1]:""}</span></button>`;
  };
  let cells="";
  for(let i=0;i<Math.ceil((offset+end)/7)*7;i++){
    const d=i-offset+1,day=month+"-"+pad(d);
    cells+=d<1||d>end?'<div class="day blank"></div>':`<div class="day ${day===today?"today":""}"><span>${d}</span>${events.filter(e=>dayOf(e)===day).map(e=>eventButton(e)).join("")}</div>`;
  }
  const other=visibleEvents.find(e=>dayOf(e).slice(0,7)>month)||visibleEvents.at(-1);
  const nextLink=other&&!events.length?`<button class="bare" data-jump="${dayOf(other).slice(0,7)}">View ${fmt(dayOf(other),{month:"long",year:"numeric"})}</button>`:"";
  const count=events.length+" deadline"+(events.length===1?"":"s")+" in "+title;
  $("#status").textContent=count;
  $("#export").disabled=!visibleEvents.length;
  result.innerHTML=visibleEvents.length?`<div class="calendar">
    <div class="cal-head"><h2>${title}</h2><button class="control" data-jump="${today.slice(0,7)}">Today</button>
    <div class="row"><button class="icon-btn" aria-label="Previous month" data-month="-1">${icon("prev")}</button><button class="icon-btn" aria-label="Next month" data-month="1">${icon("next")}</button></div></div>
    <div class="weeks">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(x=>'<span>'+x+'</span>').join("")}</div>
    <div class="cells">${cells}</div><div class="events-list">${events.map(e=>eventButton(e,true)).join("")}</div>
    <p class="legend">${count} · ${zone==="Local"?"Local time":zone} ${nextLink}</p></div>`:empty();
}
function openDialog(title,body){
  modal.innerHTML=`<div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-btn" aria-label="Close" data-close>${icon("close")}</button></div>${body}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function options(title,type,vals,active,draw,help=""){
  openDialog(title,'<div class="options">'+vals.map(v=>`<button data-pick="${type}" data-val="${v}" aria-pressed="${v===active}">${draw(v)}${v===active?icon("check"):""}</button>`).join("")+"</div>"+(help?'<p class="info">'+help+'</p>':""));
}
function details(c){
  const now=Date.now();
  let rounds=c.rounds.map((r,i)=>{
    let label=c.id==="VLDB"?fmt(r.at(-1).date.slice(0,10),{month:"long"})+" round":"Round "+(i+1);
    return (c.rounds.length>1?'<h3 class="round">'+label+'</h3>':"")+r.map(e=>`
      <div class="milestone ${now>=e.ms?"past":""}"><div>
        <strong>${e.label} ${now>=e.ms?"· Closed":"deadline"}</strong>
        <span>${exact(e,true)}</span>
        ${e.bare?"":'<small>Organizer time · '+original(e)+'</small>'}
      </div>${now<e.ms?`<button class="icon-btn add" data-single="${e.key}" aria-label="Download ${e.label} deadline" title="Download calendar file">${icon("add")}</button>`:""}</div>`).join("");
  }).join("");
  openDialog(nameOf(c),`<div class="modal-conf">
    <div class="head">${stamp(c)}<div class="identity">${c.name}<br>${badge(c)}${rankBadge(c)}</div>${book(c)}</div>
    ${meta(c)}
    ${c.status?'<p class="info"><strong>'+watchState(c)+'</strong>'+(c.closedOn?" · "+fullDate(c.closedOn)+" AoE":"")+'</p>':""}
    <div class="milestones">${rounds}</div><p class="info">${c.note}</p>
    <div class="more-links">${c.closed?"":`<button class="control" data-add="${c.index}">${icon("add")}Add to calendar</button>`}
    <a class="action" href="${c.url}" target="_blank" rel="noopener noreferrer">${icon("link")}Official dates</a></div>
  </div>`);
}
function showFilters(){
  const select=(id,label,items,current)=>`<label>${label}<span class="select-wrap"><select name="${id}">${items.map(([v,text])=>`<option value="${v}"${v===current?" selected":""}>${text}</option>`).join("")}</select>${icon("down")}</span></label>`;
  openDialog("Filter conferences",`<form id="filters-form"><div class="filters">
    ${select("area","Research area",[["","All areas"],...areas.map(x=>[x,x])],area)}
    ${select("country","Location",[["","All locations"],...countries.map(x=>[x,x])],country)}
    ${select("days","Deadline window",[["","Any time"],["7","Next 7 days"],["14","Next 14 days"],["30","Next 30 days"],["90","Next 90 days"]],days)}
    ${select("stage","Deadline type",[["","All types"],["Abstract or registration","Abstract or registration"],["Paper","Paper"]],stage)}
    ${tab==="saved"?"":`<label><input type="checkbox" name="saved" ${savedOnly?"checked":""}> Saved conferences only</label>
    <label><input type="checkbox" name="past" ${showPast?"checked":""}> Include closed deadlines</label>`}
    </div><div class="modal-actions"><button class="bare" type="button" data-clear>Reset filters</button><button class="action" type="submit">Apply filters</button></div></form>`);
}
function clearFilters(search=false){
  area=country=days=stage=month="";onlyStars=watchOpen=false;savedOnly=showPast=false;
  if(search)$("#search").value="";
}
function chooseDates(events,title,group=false){
  const valid=events.filter(e=>e.ms>Date.now());
  if(!valid.length){openDialog("No upcoming dates",'<p class="info">All listed deadlines have passed.</p>');return}
  openDialog(title,`<p class="info">Download a calendar file for Apple Calendar, Outlook or Google Calendar. Each timed deadline includes a one-day reminder.</p>
    <form id="export-form"><div class="milestones">
    ${group?`<label class="milestone"><span><strong>All matching deadlines</strong><small>${valid.length} dates across all months</small></span><input type="radio" name="group" value="all" checked></label>
    <label class="milestone"><span><strong>This month only</strong><small>${fmt(month+"-01",{month:"long",year:"numeric"})} · ${valid.filter(e=>dayOf(e).startsWith(month)).length} dates</small></span><input type="radio" name="group" value="month" ${valid.some(e=>dayOf(e).startsWith(month))?"":"disabled"}></label>`:
    valid.map(e=>`<label class="milestone"><span><strong>${e.label}</strong><small>${exact(e,true)}</small></span><input type="checkbox" name="which" value="${e.key}" ${e.round===conferences[e.conf].next.round?"checked":""}></label>`).join("")}
    </div><div class="modal-actions"><button type="button" data-close class="bare">Cancel</button><button class="action">${icon("download")}Download .ics</button></div></form>`);
  $("#export-form").onsubmit=ev=>{
    ev.preventDefault();const form=new FormData(ev.target);
    const selected=valid.filter(e=>group?(form.get("group")==="all"||dayOf(e).startsWith(month)):form.getAll("which").includes(e.key));
    if(!selected.length){ev.target.querySelector(".action").textContent="Select a date first";return}
    download(selected);modal.close();
  };
}
function calendarFile(events){
  const esc=s=>s.replaceAll("\\","\\\\").replaceAll("\n","\\n").replaceAll(",","\\,").replaceAll(";","\\;");
  const compact=t=>new Date(t).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Drisha Labs//Conference Deadlines//EN","CALSCALE:GREGORIAN"];
  for(const e of events){
    const c=conferences[e.conf];
    const title=nameOf(c)+" · "+e.label+" deadline";
    lines.push("BEGIN:VEVENT","UID:"+e.key.replaceAll(" ","-")+"@drisha-labs","DTSTAMP:"+compact(Date.now()),"SUMMARY:"+esc(title),
      "DESCRIPTION:"+esc(original(e)+"\n"+c.note+"\n"+c.url),"URL:"+c.url,"TRANSP:TRANSPARENT");
    if(e.bare)lines.push("DTSTART;VALUE=DATE:"+e.date.replaceAll("-",""),"DTEND;VALUE=DATE:"+compact(Date.parse(e.date)+dayMs).slice(0,8));
    else lines.push("DTSTART:"+compact(e.ms),"DTEND:"+compact(e.ms+60000),"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:"+esc(title),"END:VALARM");
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  // Fold lines by UTF-8 octet count without splitting a code point.
  const enc=new TextEncoder();
  return lines.map(line=>{
    let out="",bytes=0;
    for(const ch of line){
      const width=enc.encode(ch).length;
      if(bytes+width>75){out+="\r\n ";bytes=1}
      out+=ch;bytes+=width;
    }
    return out;
  }).join("\r\n")+"\r\n";
}
function download(events){
  const file=new Blob([calendarFile(events)],{type:"text/calendar;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(file);
  a.download=(events.every(e=>e.conf===events[0].conf)?conferences[events[0].conf].key.replaceAll(" ","-"):"Drisha-Labs")+"-deadlines.ics";
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

$("#theme").onclick=()=>{dark=!dark;save("dark",dark);applyTheme()};
$("#season").onclick=()=>{options("Seasonal theme","season",["auto",...seasons],season,s=>s==="auto"?icon("calendar")+"Automatic":'<span class="swatch" data-season="'+s+'"></span>'+cap(s),"Automatic follows Northern Hemisphere seasons. Your choice is saved on this device.");
  if(!window.labWeather)return;
  const toggle=document.createElement("button");
  toggle.className="motion-control control";
  const update=()=>{
    const on=window.labWeather.isOn();
    toggle.textContent="Seasonal animation · "+(on?"On":"Off");
    toggle.setAttribute("aria-pressed",on);
  };
  toggle.onclick=()=>{window.labWeather.toggle();update()};
  update();modal.appendChild(toggle);
  modal.insertAdjacentHTML("beforeend",'<p class="info">Tap the landscape to stir the snow, petals, fireflies or leaves.</p>');
};
$("#zone").onclick=()=>options("Deadline time zone","zone",Object.keys(zones),zone,z=>zones[z][1]+" · "+(z==="Local"?zones[z][0]:z),"Submission times change with your selection. Conference dates stay local to the host city.");
$("#filter").onclick=showFilters;
$("#sources").onclick=()=>openDialog("About the deadlines",`
  <p class="info">Drisha Labs tracks selected research paper calls in computer science and AI. Dates were checked against the organizers’ pages on ${fullDate(checkedOn)}. Open a conference and choose Official dates for changes or additional requirements.</p>
  <p class="info">A* badges use the <a href="${rankUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">ICORE 2026 conference rankings</a>. The watchlist separates closed and unconfirmed paper calls from upcoming submissions. Separate tracks, such as tutorials, appear by name in the calendar.</p>
  <p class="info">The default countdown shows the next step for new submissions, including abstract registration when required. For rolling calls, open the conference to see every listed round. Switching the sort to Paper date shows full-paper countdowns.</p>
  <p class="info">End-of-day Anywhere on Earth (AoE) dates use 23:59 UTC−12. A date without a published time has no countdown. Calendar exports are snapshots. Saved conferences and preferences stay in this browser.</p>`);
$("#export").onclick=()=>chooseDates(visibleEvents,"Export calendar",true);
$("#sort").onchange=()=>{if(stage==="Abstract or registration"&&$("#sort").value==="paper")stage="";render()};
$("#search").oninput=()=>{month="";render()};
window.addEventListener("hashchange",()=>{
  tab=getTab();clearFilters(true);render();window.scrollTo(0,0);
});
window.addEventListener("resize",renderArea);
document.addEventListener("keydown",ev=>{
  if((ev.key==="m"||ev.key==="M")&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey&&!modal.open&&document.activeElement!==$("#search")&&window.labWeather){
    if(!ev.repeat)toast(window.labWeather.toggle()?"Seasonal animation on":"Seasonal animation off");
    return;
  }
  if(ev.key==="/"&&!modal.open&&document.activeElement!==$("#search")&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey){
    ev.preventDefault();$("#search").focus();
  }
});
document.addEventListener("submit",ev=>{
  if(ev.target.id!=="filters-form")return;
  ev.preventDefault();const f=new FormData(ev.target);
  area=f.get("area");country=f.get("country");days=f.get("days");stage=f.get("stage");
  showPast=f.has("past");savedOnly=f.has("saved");month="";
  if(stage==="Abstract or registration"&&$("#sort").value==="paper")$("#sort").value="next";
  modal.close();render();
});
modal.onclick=ev=>{
  if(ev.target!==modal)return;
  let b=modal.getBoundingClientRect();
  if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)modal.close();
};
document.addEventListener("click",ev=>{
  const b=ev.target.closest("button,a");if(!b)return;
  const d=b.dataset;
  if("home" in d){clearFilters(true);$("#sort").value="next";render();window.scrollTo(0,0)}
  if("close" in d){modal.close();return}
  if("book" in d){toggleBook(conferences[d.book]);return}
  if("open" in d){details(conferences[d.open]);return}
  if("add" in d){const c=conferences[d.add];chooseDates(c.events,nameOf(c)+" calendar");return}
  if("single" in d){download([conferences.flatMap(c=>c.events).find(e=>e.key===d.single)]);return}
  if("view" in d){layout=d.view;save("layout",layout);render();return}
  if("area" in d){area=d.area;month="";render();$('#areas [aria-pressed=true]').focus({preventScroll:true});return}
  if(b.id==="only-stars"){onlyStars=!onlyStars;month="";render();$("#only-stars").focus({preventScroll:true});return}
  if(b.id==="toggle-watch"){watchOpen=!watchOpen;render();$("#toggle-watch").focus({preventScroll:true});return}
  if(b.id==="more"){options("Research areas","area",["",...areas],area,a=>a?'<span class="dot" style="--color:'+colors[a]+'"></span>'+a:"All areas");return}
  if("pick" in d){
    if(d.pick==="season"){season=d.val;save("season",season);applyTheme()}
    if(d.pick==="zone"){zone=d.val;save("zone",zone);month=""}
    if(d.pick==="area"){area=d.val;month=""}
    modal.close();render();
    if(d.pick==="area")$('#areas [aria-pressed=true]').scrollIntoView({block:"nearest",inline:"nearest"});
    return;
  }
  if("clear" in d){clearFilters();modal.close();render();return}
  if("reset" in d){
    if(d.reset==="stage")stage="";
    if(d.reset==="country")country="";
    if(d.reset==="days")days="";
    if(d.reset==="showPast")showPast=false;
    if(d.reset==="savedOnly")savedOnly=false;
    month="";render();return;
  }
  if("empty" in d){
    clearFilters(true);if(d.empty==="browse")location.hash="deadlines";
    if(d.empty==="past")showPast=true;render();return;
  }
  if("month" in d){
    const t=new Date(month+"-01T00:00:00Z");t.setUTCMonth(t.getUTCMonth()+Number(d.month));
    month=t.toISOString().slice(0,7);renderCalendar();return;
  }
  if("jump" in d){month=d.jump;renderCalendar()}
});
function tick(){
  if(document.hidden)return;
  if(Date.now()>=updateAt){applyTheme();render()}else if(tab!=="calendar")clocks();
}
document.addEventListener("visibilitychange",tick);
applyTheme();render();setInterval(tick,1000);

