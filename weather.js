"use strict";
// Draw only the banner. Bitmap sprites avoid redrawing paths on every TV frame.
(function(){
  const host=document.querySelector(".hero")||document.querySelector("#board header");
  if(!host)return;
  const tv=!!document.getElementById("board"),root=document.documentElement;
  const canvas=document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  canvas.className="weather";
  host.insertBefore(canvas,host.firstChild);
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  const random=(min,max)=>min+(max-min)*Math.random();
  const tau=Math.PI*2;
  const choice=()=>{try{return localStorage.getItem("drisha.motion")}catch(_){return null}};
  let enabled=choice()===null?!reduced.matches:choice()==="on";
  let w,h,type,sprites=[],parts=[],last=0,elapsed=0,frame=0,inView=true;
  let pointer={x:-1000,y:-1000,life:0},gust=0;
  function sprite(kind,i){
    const img=document.createElement("canvas");img.width=img.height=96;
    const g=img.getContext("2d");g.translate(48,48);g.lineCap="round";g.lineJoin="round";
    if(kind==="winter"){
      if(i===0){
        g.fillStyle="white";g.beginPath();g.arc(0,0,28,0,tau);g.fill();
      }else{
        g.beginPath();
        for(let arm=0;arm<6;arm++){
          g.moveTo(0,0);g.lineTo(0,-39);
          for(let j=0;j<(i===1?1:2);j++){
            const y=-21+j*10;
            g.moveTo(-10,y-9);g.lineTo(0,y);g.lineTo(10,y-9);
          }
          g.rotate(Math.PI/3);
        }
        g.strokeStyle="rgba(39,114,195,.55)";g.lineWidth=8;g.stroke();
        g.strokeStyle="#fff";g.lineWidth=5;g.stroke();
      }
    }else if(kind==="spring"){
      g.fillStyle=["#ffa7cd","#ffe2ee","#ec75a7"][i];g.strokeStyle="#dc6e9a";g.lineWidth=2;
      g.beginPath();g.moveTo(0,38);g.bezierCurveTo(-43,2,-21,-46,-7,-34);g.lineTo(0,-24);g.lineTo(8,-36);
      g.bezierCurveTo(27,-44,38,8,0,38);g.fill();g.stroke();
      g.strokeStyle="#fffb";g.beginPath();g.moveTo(0,30);g.lineTo(-3,0);g.stroke();
    }else if(kind==="summer"){
      const bloom=g.createRadialGradient(0,0,2,0,0,45);
      bloom.addColorStop(0,"#ffffe8");bloom.addColorStop(.16,"#fff88e");bloom.addColorStop(.38,"#efef50ac");bloom.addColorStop(1,"#ffce2800");
      g.fillStyle=bloom;g.fillRect(-47,-47,94,94);
      if(i===2){g.fillStyle="#fffce5";g.beginPath();g.moveTo(0,-36);g.quadraticCurveTo(3,-2,27,0);g.quadraticCurveTo(3,2,0,36);g.quadraticCurveTo(-3,2,-27,0);g.quadraticCurveTo(-3,-2,0,-36);g.fill()}
    }else{
      g.fillStyle=["#f79924","#ce421e","#ffc14e"][i];g.strokeStyle="#b94a1b";g.lineWidth=1.6;
      g.beginPath();g.moveTo(0,-42);for(const a of [[10,-21],[18,-25],[15,-5],[34,-15],[30,-1],[41,4],[15,20],[20,28],[0,24],[-20,28],[-15,20],[-41,4],[-30,-1],[-34,-15],[-15,-5],[-18,-25],[-10,-21]])g.lineTo(a[0],a[1]);
      g.closePath();g.fill();g.stroke();
      g.lineWidth=3;g.beginPath();g.moveTo(0,39);g.lineTo(0,-26);g.moveTo(-22,0);g.lineTo(0,18);g.lineTo(22,0);g.stroke();
    }
    return img;
  }
  function particle(x,y,burst=false){
    const i=type==="winter"&&Math.random()<.60&&!burst?0:(Math.random()<.5?1:2);
    const idx=type==="winter"?i:Math.floor(Math.random()*3);
    const z=Math.random();
    let size=type==="summer"?17+z*21:type==="winter"&&idx===0?3+z*7:12+z*17;
    size*=Math.min(1.5,Math.max(.74,w/1300));
    return {x,y,i:idx,size,phase:random(0,tau),rot:random(0,tau),spin:random(-1.15,1.15),alpha:.52+z*.47,
      speed:(type==="summer"?-1:1)*(12+z*(type==="summer"?14:31))*(tv ? 0.83 : 1),
      vx:burst?random(-155,155):0,vy:burst?random(-135,75):0,life:burst?random(1.5,2.6):Infinity};
  }
  function reset(){
    w=host.clientWidth;h=host.clientHeight;
    const dpr=Math.min(window.devicePixelRatio||1,1.5,2500/Math.max(w,1));
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    type=root.dataset.season||"winter";
    sprites=[0,1,2].map(i=>sprite(type,i));
    const count=Math.min(115,Math.round(Math.max(17,w/(type==="winter"?16:28))));
    parts=Array.from({length:count},()=>particle(random(0,w),random(0,h)));
    schedule();
  }
  function paint(dt){
    elapsed+=dt;pointer.life-=dt;gust*=Math.exp(-dt*2);
    ctx.clearRect(0,0,w,h);
    for(let j=parts.length-1;j>=0;j--){
      const p=parts[j];
      if((p.life-=dt)<0){parts.splice(j,1);continue}
      const bubble=Number.isFinite(p.life);
      if(pointer.life>0){
        const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
        if(dist<125){const push=(1-dist/125)*dt*5;p.x+=dx*push;p.y+=dy*push}
      }
      const drift=Math.sin(elapsed*1.3+p.phase);
      p.x+=dt*(drift*19+9+gust+p.vx);p.y+=dt*(p.speed+p.vy+drift*4);p.rot+=dt*p.spin;
      p.vx*=Math.exp(-dt*1.9);p.vy*=Math.exp(-dt*1.9);
      if(!bubble){
        if(p.y>h+20||p.y< -21){p.y=type==="summer"?h+18:-19;p.x=random(0,w)}
        if(p.x>w+25)p.x=-24;else if(p.x< -25)p.x=w+24;
      }
      const overText=p.x<(tv ? 0.39 : 0.47)*w || (tv && p.x>w*.79);
      let fade=overText ? 0.34 : 1;
      if(bubble)fade=Math.min(1,p.life*1.8);
      if(type==="summer")fade*=.7+.3*Math.sin(elapsed*3+p.phase);
      const fold=(type==="spring"||type==="autumn") ? .35+.65*Math.abs(Math.cos(p.phase+elapsed*1.85)) : 1;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(fold,1);
      ctx.globalAlpha=fade*p.alpha;ctx.drawImage(sprites[p.i],-p.size/2,-p.size/2,p.size,p.size);ctx.restore();
    }
  }
  function running(){return enabled&&!document.hidden&&inView&&!root.classList.contains("paused")}
  function animate(t){
    frame=0;if(!running())return;
    if(!last||t-last>=32){paint(Math.min(.07,(t-last)/1000));last=t}
    frame=requestAnimationFrame(animate);
  }
  function schedule(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;last=0;
    if(!enabled)ctx.clearRect(0,0,w,h);
    else if(running())frame=requestAnimationFrame(animate);
    else if(root.classList.contains("paused"))paint(0);
  }
  function burst(x,y){
    if(!running())return;
    pointer.life=0;gust=Math.sign(x-w*.5)*75;
    for(let i=0;i<16&&parts.length<150;i++)parts.push(particle(x+random(-14,14),y+random(-7,7),true));
  }
  host.addEventListener("pointermove",ev=>{
    if(!running()||ev.pointerType==="touch")return;
    const rect=host.getBoundingClientRect();
    pointer={x:ev.clientX-rect.left,y:ev.clientY-rect.top,life:.32};
  },{passive:true});
  host.addEventListener("click",ev=>{
    if(ev.target.closest("a,button"))return;
    const rect=host.getBoundingClientRect();burst(ev.clientX-rect.left,ev.clientY-rect.top);
  });
  new MutationObserver(()=>{
    if(root.dataset.season!==type){reset();burst(w*.64,h*.45)}
    else schedule();
  }).observe(root,{attributes:true,attributeFilter:["data-season","class"]});
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule()}).observe(host);
  document.addEventListener("visibilitychange",schedule);
  window.addEventListener("resize",reset);
  window.addEventListener("storage",e=>{if(e.key==="drisha.motion"){enabled=choice()===null?!reduced.matches:choice()==="on";schedule()}});
  window.labWeather={
    isOn:()=>enabled,
    toggle:()=>{enabled=!enabled;try{localStorage.setItem("drisha.motion",enabled?"on":"off")}catch(_){}
      schedule();if(enabled)burst(w*.65,h*.48);return enabled},
    burst:()=>burst(w*.66,h*.5)
  };
  reset();
})();
