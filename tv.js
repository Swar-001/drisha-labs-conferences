"use strict";
(function(){
  const $=id=>document.getElementById(id);
  const root=document.documentElement;
  const track=$("track"),watch=$("watched"),day=86400000;
  const tvPortrait=matchMedia("(max-aspect-ratio:4/5)");
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  const format=opt=>new Intl.DateTimeFormat("en-US",Object.assign({timeZone:"Asia/Kolkata"},opt));
  const dateFmt=format({month:"short",day:"numeric",year:"numeric"});
  const timeFmt=format({hour:"numeric",minute:"2-digit",hour12:true});
  const dayFmt=format({weekday:"short",month:"short",day:"numeric",year:"numeric"});
  const monthFmt=format({month:"numeric"});
  const shortFmt=format({month:"short",day:"numeric"});
  const bareFmt=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
  function pref(key,fallback){
    try{return JSON.parse(localStorage.getItem("drisha."+key))||fallback}catch(_){return fallback}
  }
  function remember(key,value){try{localStorage.setItem("drisha."+key,JSON.stringify(value))}catch(_){}}
  const seasons=["winter","spring","summer","autumn"];
  const speeds=[4,7,10,15];
  let seconds=pref("tv-speed",7);
  if(!speeds.includes(seconds))seconds=7;
  let onlyStars=location.hash==="#astar"||pref("tv-astar",false)===true;
  let paused=false,offset=0,stripe=0,watchIndex=0,rows=5,items=[],pending=[],nextChange=0;
  let scene=pref("season","auto");
  let motion=null,nextScroll=0,nextWatch=0,wakeLock=null,msgTimer,resizeTimer;
  const pad=x=>("0"+x).slice(-2);
  const describe=e=>e.label==="Paper"?"Full paper":e.label;
  const activeRound=c=>c.rounds[c.next.round];
  const city=c=>c.city.split(",")[0];
  function summary(e,now){
    if(!e)return '<div class="single">—</div>';
    return '<div class="date">'+(e.bare?bareFmt.format(Date.parse(e.date)):dateFmt.format(e.ms))+'</div>'+
      '<div class="small">'+(e.ms<=now?describe(e)+" closed":e.bare?"Time TBA":timeFmt.format(e.ms)+" IST")+'</div>';
  }
  function row(c,i,now){
    const r=activeRound(c),before=r.length>1?r[0]:null;
    const detail=c.area+" · "+city(c);
    const title=nameOf(c);
    return `<div class="entry columns ${i%2?"alt":""}" data-index="${c.index}">
      <div class="conf">${stamp(c)}<div>
        <div class="name ${title.length>15?"long":""}">${title} ${rankBadge(c)}</div>
        <div class="small">${detail}</div>
      </div></div>
      <div class="pre ${c.late?"expired":""}">${summary(before,now)}</div>
      <div class="paper">${summary(tvPortrait.matches?c.next:c.paper,now)}</div>
      <div class="remaining"><div class="date"></div><div class="small">${c.next.bare?"Time TBA":describe(c.next)+(c.late?" · registered only":"")}</div></div>
    </div>`;
  }
  function clocks(now){
    const t=timeFmt.format(now)+" IST",d=dayFmt.format(now);
    if($("time").textContent!==t)$("time").textContent=t;
    if($("today").textContent!==d)$("today").textContent=d;
    for(const el of track.children){
      if(!el.hasAttribute("data-index"))continue;
      const e=conferences[+el.dataset.index].next;
      const cell=el.querySelector(".remaining"),num=cell.firstElementChild;
      const ms=Math.max(0,e.ms-now),s=Math.ceil(ms/1000);
      const value=e.bare?"Date only":(s>=86400?Math.floor(s/86400)+"d "+pad(Math.floor(s/3600)%24)+"h "+pad(Math.floor(s/60)%60)+"m":pad(Math.floor(s/3600))+"h "+pad(Math.floor(s/60)%60)+"m "+pad(s%60)+"s");
      if(num.textContent!==value)num.textContent=value;
      cell.className="remaining"+(e.bare?"":ms<=10*day?" urgent":ms<=21*day?" soon":"");
    }
  }
  function watchPair(){
    watch.parentElement.hidden=!pending.length;
    if(!pending.length)return;
    const pair=pending.length===1?pending:[pending[watchIndex],pending[(watchIndex+1)%pending.length]];
    watch.innerHTML=pair.filter(Boolean).map(c=>{
      let status=watchState(c);
      if(c.next)status+=" · "+(c.id==="CVPR"?"Tutorials":"Posters")+" "+shortFmt.format(c.next.ms);
      return '<div class="watch-item">'+stamp(c)+'<div><b>'+nameOf(c)+'</b><span class="small">'+status+'</span></div></div>';
    }).join("");
  }
  function draw(){
    const now=Date.now(),n=items.length;
    if(!n){
      track.innerHTML='<p class="blank">No upcoming paper calls. Check the tracker for updates.</p>';
    }else{
      let visible="";
      for(let i=0;i<Math.min(rows,n);i++)visible+=row(items[(offset+i)%n],stripe+i,now);
      track.innerHTML=visible;
    }
    $("position").textContent=(paused?"Paused":n>rows?"Auto-scroll":"Upcoming")+" · "+n+" calls";
    $("progress").style.transform="scaleX("+(n>rows?(offset+1)/n:1)+")";
    clocks(now);
  }
  function seasonButton(){
    const current=root.dataset.season;
    $("season-mode").textContent=current[0].toUpperCase()+current.slice(1)+(scene==="auto"?" · Auto":"");
    $("season-mode").setAttribute("aria-label","Change season, "+$("season-mode").textContent);
  }
  function controls(){
    seasonButton();
    root.classList.toggle("paused",paused);
    $("toggle").innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(paused?'<path fill="currentColor" d="M7 4v16l13-8z"/>':'<path stroke-width="4" d="M7.5 4v16M16.5 4v16"/>')+"</svg>"+(paused?"Play":"Pause");
    $("speed").textContent=seconds+" sec";
    $("speed").setAttribute("aria-label","Change scroll interval, "+seconds+" seconds");
    $("rank").setAttribute("aria-pressed",String(onlyStars));
    document.querySelector(".paper-label").textContent=tvPortrait.matches?"Next date":"Full paper";
  }
  function resetTimers(){const now=Date.now();nextScroll=now+seconds*1000;nextWatch=now+14000}
  function stopMove(){
    if(motion!==null)clearTimeout(motion);
    motion=null;track.style.transition="none";track.style.transform="";
  }
  function rebuild(keep){
    stopMove();
    const previous=keep&&items.length?items[offset].key:null,now=Date.now();
    const s=scene;
    root.dataset.season=seasons.includes(s)?s:seasons[Math.floor((+monthFmt.format(now)%12)/3)];
    rows=Number(getComputedStyle(root).getPropertyValue("--rows").trim())||5;
    nextChange=now+30*60*1000;
    for(const c of conferences){
      selectRound(c,now);
      for(const e of c.events)if(e.ms>now)nextChange=Math.min(nextChange,e.ms);
    }
    items=conferences.filter(c=>!c.status&&!c.closed&&(!onlyStars||c.star)).sort((a,b)=>a.next.ms-b.next.ms||a.id.localeCompare(b.id));
    pending=conferences.filter(c=>c.status&&c.star);
    offset=Math.max(0,items.findIndex(c=>c.key===previous));
    if(items.length<=rows)offset=0;
    watchIndex=0;watchPair();controls();draw();resetTimers();
  }
  function move(direction,animate){
    if(items.length<=rows||motion!==null)return;
    const n=items.length,target=(offset+direction+n)%n;
    function finish(){stopMove();offset=target;stripe=1-stripe;draw()}
    if(reduced.matches||!animate){finish();return}
    const h=track.firstElementChild.getBoundingClientRect().height;
    if(direction>0){
      track.insertAdjacentHTML("beforeend",row(items[(offset+rows)%n],stripe+rows,Date.now()));
    }else{
      track.insertAdjacentHTML("afterbegin",row(items[target],1-stripe,Date.now()));
      track.style.transform="translate3d(0,-"+h+"px,0)";
    }
    clocks(Date.now());
    void track.offsetHeight;
    track.style.transition="transform 850ms cubic-bezier(.34,.1,.28,1)";
    track.style.transform=direction>0?"translate3d(0,-"+h+"px,0)":"translate3d(0,0,0)";
    motion=setTimeout(finish,885);
  }
  function pulse(){
    if(document.hidden)return;
    const now=Date.now();
    if(now>=nextChange)rebuild(true);
    clocks(now);
    if(paused)return;
    if(now>=nextScroll){move(1,true);nextScroll=now+seconds*1000}
    if(pending.length>2&&now>=nextWatch){watchIndex=(watchIndex+2)%pending.length;watchPair();nextWatch=now+14000}
  }
  function note(msg){clearTimeout(msgTimer);$("notice").textContent=msg;msgTimer=setTimeout(()=>$("notice").textContent="",4200)}
  async function keepAwake(){
    if(!navigator.wakeLock||document.hidden||wakeLock)return;
    try{
      const lock=await navigator.wakeLock.request("screen");
      wakeLock=lock;
      lock.addEventListener("release",()=>{if(wakeLock===lock)wakeLock=null});
    }catch(_){/* Android browsers may require a gesture or device-level display settings. */}
  }
  function fullscreen(){
    const full=!!(document.fullscreenElement||document.webkitFullscreenElement);
    const host=full?document:root;
    const fn=full?(document.exitFullscreen||document.webkitExitFullscreen):(root.requestFullscreen||root.webkitRequestFullscreen);
    function fail(){note("Use your browser’s full-screen mode to hide its toolbar.")}
    if(!fn){fail();return}
    try{const task=fn.call(host);if(task&&task.catch)task.catch(fail)}catch(_){fail()}
  }
  function onFull(){
    const on=!!(document.fullscreenElement||document.webkitFullscreenElement);
    $("full").lastElementChild.textContent=on?"Windowed":"Full screen";
    $("full").setAttribute("aria-label",on?"Exit full screen":"Full screen");
    keepAwake();
  }
  $("toggle").onclick=()=>{
    paused=!paused;stopMove();controls();draw();resetTimers();
  };
  $("speed").onclick=()=>{
    seconds=speeds[(speeds.indexOf(seconds)+1)%speeds.length];
    remember("tv-speed",seconds);controls();nextScroll=Date.now()+1000*seconds;
  };
  $("rank").onclick=()=>{
    onlyStars=!onlyStars;remember("tv-astar",onlyStars);
    if(location.hash==="#astar"&&!onlyStars)history.replaceState(null,"",location.pathname+location.search);
    rebuild(false);
  };
  $("season-mode").onclick=()=>{
    const current=root.dataset.season;
    const natural=seasons[Math.floor((+monthFmt.format(Date.now())%12)/3)];
    const next=seasons[(seasons.indexOf(current)+1)%4];
    scene=next===natural?"auto":next;
    root.dataset.season=scene==="auto"?natural:scene;
    remember("season",scene);
    seasonButton();
  };
  $("full").onclick=fullscreen;
  $("window").onclick=()=>$("toggle").click();
  const nav=Array.from($("remote").querySelectorAll("button,a"));
  document.addEventListener("keydown",ev=>{
    if(ev.ctrlKey||ev.altKey||ev.metaKey)return;
    let key=ev.key||"";
    if(!key||key==="Unidentified")key=({13:"Enter",23:"Enter",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",85:"MediaPlayPause",179:"MediaPlayPause"})[ev.keyCode];
    let i=nav.indexOf(document.activeElement);
    if(key==="ArrowLeft"||key==="ArrowRight"){
      const dir=key==="ArrowRight"?1:-1;
      nav[(i<0?(dir===1?0:nav.length-1):(i+dir+nav.length)%nav.length)].focus();
    }else if(key==="ArrowUp"||key==="ArrowDown"||key==="PageDown"||key==="PageUp"){
      stopMove();draw();move(key.includes("Up")?-1:1,false);resetTimers();
    }else if(key==="Enter"||key==="Select"||key==="Accept"){
      if(!ev.repeat)nav[Math.max(i,0)].click();
    }else if(key===" "||key==="MediaPlayPause"||key==="p"||key==="P"){
      if(!ev.repeat)$("toggle").click();
    }else if(key==="f"||key==="F"){if(!ev.repeat)fullscreen()}
    else if(key==="t"||key==="T"){if(!ev.repeat)$("season-mode").click()}
    else if(key==="m"||key==="M"){if(!ev.repeat&&window.labWeather)note(window.labWeather.toggle()?"Seasonal animation on":"Seasonal animation off")}
    else if(key==="s"||key==="S"){if(!ev.repeat)$("speed").click()}
    else if(key==="a"||key==="A"){if(!ev.repeat)$("rank").click()}
    else return;
    ev.preventDefault();keepAwake();
  });
  document.addEventListener("click",keepAwake);
  document.addEventListener("fullscreenchange",onFull);
  document.addEventListener("webkitfullscreenchange",onFull);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){rebuild(true);keepAwake()}});
  window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>rebuild(true),160)});
  window.addEventListener("storage",ev=>{if(ev.key==="drisha.season"){scene=pref("season","auto");rebuild(true)}});
  rebuild(false);keepAwake();setInterval(pulse,500);
})();
