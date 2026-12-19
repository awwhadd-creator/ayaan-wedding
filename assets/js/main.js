/* ================= EDIT HERE: all wedding details ================= */
var CFG = {
  whatsapp: "918770463802",           // RSVP WhatsApp (country code + number)
  musicSrc: "",                        // optional: "assets/audio/music.mp3" (leave empty for built-in soft music)
  countdownTo: "2026-12-31T18:00:00+05:30",
  events: [
    {d:"31 Dec 2026", n:"Haldi Ceremony", t:"After Maghrib", v:"Snehlatagunj, near Rajkumar, Indore", note:"Ayan & Bushra, Radifa & Hamid", c:"#5aa0dc"},
    {d:"1 Jan 2027", n:"Nikah Ceremony", t:"After Maghrib", v:"From Manikbagh Square to Gokul Garden, Manikbagh, Indore", note:"Ayan & Bushra", c:"#1f3a5f"},
    {d:"2 Jan 2027", n:"Nikah Ceremony", t:"After Maghrib", v:"MR 9 Robot Square, Opposite Mehek Vatika, Rang Mahel Garden, Indore", note:"Radifa & Hamid", c:"#3d6fb4"},
    {d:"2 Jan 2027", n:"Reception Ceremony", t:"After Maghrib", v:"MR 9 Robot Square, Opposite Mehek Vatika, Rang Mahel Garden, Khajrana, Indore", note:"Ayan & Bushra and Radifa & Hamid", c:"#7fb2e5"}
  ],
  venues: [
    {n:"Snehlatagunj", a:"Snehlatagunj, near Rajkumar, Indore", q:"Snehlatagunj Indore", f:["Haldi Ceremony, 31 Dec"]},
    {n:"Manikbagh Square to Gokul Garden", a:"Manikbagh, Indore", q:"Gokul Garden Manikbagh Indore", f:["Nikah (Ayan & Bushra), 1 Jan"]},
    {n:"MR 9 Robot Square", a:"Opposite Mehek Vatika, Rang Mahel Garden, Khajrana, Indore", q:"Rang Mahel Garden Khajrana Indore", f:["Nikah (Radifa & Hamid), 2 Jan","Reception Ceremony, 2 Jan"]}
  ]
};
/* =================================================================== */

var $ = function(id){return document.getElementById(id)};
var fmt = function(p){return p.slice(0,5)+" "+p.slice(5)};

/* ---------- artwork ---------- */
function sprig(x,y,len,rot){
  var s='<g transform="translate('+x+' '+y+') rotate('+rot+')" filter="url(#emb)" fill="#f6faff" stroke="#d3e2f2" stroke-width=".6"><path d="M0 0C5 '+(-len*.3)+' -5 '+(-len*.65)+' 0 '+(-len)+'" fill="none" stroke-width="1.5"/>',i,yy;
  for(i=1;i<8;i++){yy=-len*i/8;s+='<ellipse cx="10" cy="'+yy+'" rx="10" ry="3.8" transform="rotate(-35 0 '+yy+')"/><ellipse cx="-10" cy="'+(yy-8)+'" rx="10" ry="3.8" transform="rotate(35 0 '+(yy-8)+')"/>';if(i%3==1)s+='<circle cx="'+(i%2?16:-16)+'" cy="'+(yy-4)+'" r="5"/>';}
  return s+'</g>';
}
var EMB='<defs><filter id="emb"><feDropShadow dx="1" dy="1" stdDeviation=".6" flood-color="#fff" flood-opacity=".95"/><feDropShadow dx="-1" dy="-1" stdDeviation=".7" flood-color="#5a7ea6" flood-opacity=".35"/></filter></defs>'+
 sprig(44,720,330,3)+sprig(78,380,190,-6)+sprig(396,720,330,-3)+sprig(362,380,190,6)+sprig(120,175,120,-24)+sprig(320,175,120,24)+sprig(130,770,110,-8)+sprig(310,770,110,8);
document.querySelectorAll(".embs").forEach(function(e){e.innerHTML=EMB});

var tgt=new Date(CFG.countdownTo).getTime();
var cdEls=null;
function tick(){
  var s=Math.floor(Math.max(0,tgt-Date.now())/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60],l=["Days","Hours","Minutes","Seconds"];
  if(!cdEls){$("cd").innerHTML=v.map(function(n,i){return (i?"<u>:</u>":"")+"<div><b></b><i>"+l[i]+"</i></div>"}).join("");cdEls=$("cd").querySelectorAll("b")}
  v.forEach(function(n,i){var t=i?String(n).padStart(2,"0"):String(n),b=cdEls[i];if(b.textContent!==t){b.textContent=t;b.classList.remove("tk");void b.offsetWidth;b.classList.add("tk")}});
}
tick();setInterval(tick,1000);

/* ---------- content ---------- */
$("tl").innerHTML=CFG.events.map(function(e){
  return "<div class='row' style='--c:"+e.c+"'><div class='t'><b>"+e.d+"</b><span>"+e.t+"</span></div>"+"<i class='dm'></i>"+
  "<div class='e'><span class='nm'>"+e.n+"</span><small>"+(e.note?"<b class='cn'>"+e.note+"</b><br>":"")+(e.v||"")+"</small></div></div>";
}).join("");

var sketch='<img class="sk" src="assets/img/orn-div.webp" width="355" height="64" alt="">';
$("vg").innerHTML=CFG.venues.map(function(v){
  var q=encodeURIComponent(v.q),u="https://www.google.com/maps/search/?api=1&query="+q;
  return "<article class='vc'>"+sketch+"<h3 class='g'>"+v.n+"</h3><p>"+v.a+"</p><div class='tags'>"+v.f.map(function(f){return "<span>"+f+"</span>"}).join("")+"</div>"+
  "<div class='mapf'><iframe loading='lazy' title='Map of "+v.n+"' referrerpolicy='no-referrer-when-downgrade' src='https://www.google.com/maps?q="+q+"&output=embed'></iframe><a class='om' href='"+u+"' target='_blank' rel='noopener'>Open in Maps</a></div></article>";
}).join("");

$("fe").innerHTML=CFG.events.map(function(e){return "<label><input type='checkbox' checked value='"+e.n+" ("+e.note+")'> "+e.n+" ("+e.note+")</label>"}).join("");

/* ---------- moving rose on the programme timeline ---------- */
function realRose(){
  var s='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="rA" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#e3effc"/><stop offset=".7" stop-color="#9cc0ea"/><stop offset="1" stop-color="#4f7fbf"/></radialGradient><radialGradient id="rB" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#eef5fd"/><stop offset="1" stop-color="#7ea8dc"/></radialGradient><radialGradient id="rC" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#2f5d9a"/><stop offset="1" stop-color="#a9c8ea"/></radialGradient></defs><g fill="#7fa396" stroke="#557a70" stroke-width=".8"><ellipse cx="20" cy="64" rx="17" ry="7" transform="rotate(-35 20 64)"/><ellipse cx="80" cy="64" rx="17" ry="7" transform="rotate(35 80 64)"/></g>',i,st=' stroke="rgba(120,40,60,.38)" stroke-width=".8"';
  for(i=0;i<7;i++)s+='<ellipse cx="50" cy="26" rx="19" ry="25" fill="url(#rA)"'+st+' transform="rotate('+i*51.4+' 50 50)"/>';
  for(i=0;i<6;i++)s+='<ellipse cx="50" cy="33" rx="14" ry="18" fill="url(#rB)"'+st+' transform="rotate('+(i*60+20)+' 50 50)"/>';
  for(i=0;i<5;i++)s+='<ellipse cx="50" cy="40" rx="9" ry="12" fill="url(#rC)"'+st+' transform="rotate('+(i*72+10)+' 50 50)"/>';
  return s+'<circle cx="50" cy="50" r="6" fill="#1f3a5f"/><path d="M44 50a6 6 0 1 1 12 0a3.5 3.5 0 1 1 -7 0" fill="none" stroke="#14263f" stroke-width="1.2"/><ellipse cx="42" cy="30" rx="6" ry="3" fill="#fff" opacity=".28" transform="rotate(-30 42 30)"/></svg>';
}
var rm=document.createElement("div");rm.id="roseM";rm.innerHTML=realRose();$("tl").appendChild(rm);
var rows=[].slice.call(document.querySelectorAll("#tl .row")),cur=-1,tk=0;
function placeRose(){
  tk=0;var mid=innerHeight*.5,best=0,bd=1e9;
  rows.forEach(function(r,i){var b=r.getBoundingClientRect(),d=Math.abs(b.top+b.height/2-mid);if(d<bd){bd=d;best=i}});
  if(best!==cur){cur=best;var r=rows[best];rm.style.transform="translateY("+(r.offsetTop+r.offsetHeight/2)+"px)";rm.classList.remove("pop");void rm.offsetWidth;rm.classList.add("pop")}
}
function reqRose(){if(!tk)tk=requestAnimationFrame(placeRose)}
addEventListener("scroll",reqRose,{passive:true});addEventListener("resize",function(){cur=-1;reqRose()});
placeRose();

/* torn paper edges */
document.querySelectorAll(".paper").forEach(function(el){
  var p=[],i,r=function(){return (Math.random()*9+1|0)};
  for(i=0;i<=40;i++)p.push(i*2.5+"% "+r()+"px");
  for(i=40;i>=0;i--)p.push(i*2.5+"% calc(100% - "+r()+"px)");
  el.style.clipPath="polygon("+p.join(",")+")";
});

/* ---------- RSVP ---------- */
$("rs").onclick=function(){$("dlg").hidden=false};
$("cl").onclick=function(){$("dlg").hidden=true};
$("dlg").addEventListener("click",function(e){if(e.target===this)this.hidden=true});
$("form").addEventListener("submit",function(e){
  e.preventDefault();
  var picks=[].map.call(document.querySelectorAll("#fe input:checked"),function(c){return c.value}).join(", ")||"none";
  var m="Assalamu alaikum! This is "+$("fn").value+". "+$("fa").value+". Guests: "+$("fg").value+". Functions: "+picks+".";
  window.open("https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(m),"_blank");
});

/* ---------- soft background music (generated in the browser, no audio file needed) ---------- */
var ac,audio,playing=false,timer;
function startMusic(){
  if(CFG.musicSrc){audio=new Audio(CFG.musicSrc);audio.loop=true;audio.volume=.45;audio.play().catch(function(){});playing=true;return}
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  ac=new AC();var master=ac.createGain();master.gain.setValueAtTime(0,ac.currentTime);master.gain.linearRampToValueAtTime(.55,ac.currentTime+5);
  var d=ac.createDelay(),fb=ac.createGain(),lp=ac.createBiquadFilter();d.delayTime.value=.45;fb.gain.value=.45;lp.type="lowpass";lp.frequency.value=2000;
  master.connect(ac.destination);master.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(ac.destination);
  var ch=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,349.23],[196,246.94,293.66,392]],n=0,seq=[0,1,2,3,2,1,2,3];
  function note(f,t,dur,vol){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.05);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.1)}
  function step(){var c=ch[Math.floor(n/8)%4],t=ac.currentTime+.05,f=c[seq[n%8]];note(f,t,3.4,.15);note(f*2,t,2,.035);if(n%8===0)note(c[0]/2,t,5.5,.12);n++}
  step();timer=setInterval(step,780);playing=true;
}
function toggleMusic(){
  playing=!playing;
  if(audio){playing?audio.play():audio.pause()}else if(ac){playing?ac.resume():ac.suspend()}
  $("mus").setAttribute("aria-pressed",playing);
}
$("mus").onclick=toggleMusic;

/* ---------- open the envelope (6 second sequence) ---------- */
function spawnPetals(){
  var cols=[["#ffffff","#bcd6f2"],["#a9cbee","#6d9fd6"],["#7fa8dc","#2f5d9a"]],j,L,c,fd;
  for(j=0;j<14;j++){L=document.createElement("div");c=cols[j%3];fd=9+Math.random()*7;L.className="lf";
    L.style.cssText="left:"+(24+Math.random()*52)+"%;animation-duration:"+fd+"s;animation-delay:-"+(Math.random()*fd)+"s";
    L.innerHTML='<i style="--w:'+(9+Math.random()*8)+'px;--a:'+c[0]+';--b:'+c[1]+';animation-duration:'+(3+Math.random()*3)+'s;animation-delay:-'+(Math.random()*4)+'s"></i>';$("petals").appendChild(L)}
}
$("open").onclick=function(){
  var cv=$("cover"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  cv.classList.add("opening");startMusic();$("mus").style.display="grid";$("mus").setAttribute("aria-pressed","true");
  setTimeout(function(){document.body.classList.add("go")},calm?0:3800);
  setTimeout(function(){cv.classList.add("gone");document.body.classList.remove("locked");window.scrollTo(0,0)},calm?300:6000);
  if(!calm){
    setTimeout(spawnPetals,4200);
    for(var i=0;i<6;i++){var p=document.createElement("div");p.className="pt";p.style.cssText="left:"+(Math.random()*100)+"%;animation-duration:"+(10+Math.random()*8)+"s;animation-delay:"+(4.5+Math.random()*8)+"s";$("petals").appendChild(p)}
  }
};

/* ---------- touch / tap flower effect (fades after ~2-3 seconds) ---------- */
(function(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var fx=$("touchfx"),live=0,last=0,C=["#ffffff","#bcd6f2","#2f5d9a","#dce9f7","#7fb0e3"];
  function bloomSvg(c,flower){
    var s='<svg viewBox="0 0 20 20">',i;
    if(flower){for(i=0;i<5;i++)s+='<ellipse cx="10" cy="5.2" rx="3.3" ry="4.6" fill="'+c+'" stroke="rgba(40,70,120,.25)" stroke-width=".4" transform="rotate('+i*72+' 10 10)"/>';s+='<circle cx="10" cy="10" r="2.2" fill="#9cc0ea"/>'}
    else s+='<path d="M10 2C16 6 16 14 10 18C4 14 4 6 10 2Z" fill="'+c+'" stroke="rgba(40,70,120,.25)" stroke-width=".4"/>';
    return s+'</svg>';
  }
  function puff(x,y,n,burst){
    var i,el,dx,dy,r,d,sc;
    for(i=0;i<n&&live<44;i++){
      el=document.createElement("div");el.innerHTML=bloomSvg(C[Math.random()*C.length|0],Math.random()<.4);el=el.firstChild;
      el.style.left=x+"px";el.style.top=y+"px";fx.appendChild(el);live++;
      dx=(Math.random()-.5)*(burst?150:70);dy=burst?-20-Math.random()*40:-6;r=(Math.random()-.5)*540;sc=.7+Math.random()*.7;d=2000+Math.random()*900;
      el.animate([{transform:"translate(0,0) rotate(0) scale(.3)",opacity:0},{transform:"translate("+dx*.55+"px,"+dy+"px) rotate("+r*.4+"deg) scale("+sc+")",opacity:.95,offset:.18},{transform:"translate("+dx+"px,"+(95+Math.random()*60)+"px) rotate("+r+"deg) scale("+sc*.9+")",opacity:0}],{duration:d,easing:"cubic-bezier(.25,.7,.4,1)"}).onfinish=(function(e){return function(){e.remove();live--}})(el);
    }
  }
  function ok(){return !document.body.classList.contains("locked")}
  addEventListener("pointerdown",function(e){if(ok())puff(e.clientX,e.clientY,8,true)},{passive:true});
  addEventListener("touchmove",function(e){var t=e.touches[0],n=Date.now();if(ok()&&t&&n-last>80){last=n;puff(t.clientX,t.clientY,1,false)}},{passive:true});
  addEventListener("mousemove",function(e){var n=Date.now();if(ok()&&e.buttons===1&&n-last>80){last=n;puff(e.clientX,e.clientY,1,false)}},{passive:true});
})();

/* ---------- smoother motion: scroll reveals + layered parallax ---------- */
(function(){
  var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll(".ht>*").forEach(function(e,i){e.style.setProperty("--i",i)});
  var sel=".intro>.ar,.intro>.tl3,.intro>.body,.intro>.small,.fam div,.cdw>.g,.cdw>.small,.cd,.paper>.g.h,.row,.ven>.g,.vc,.wl>*,.rsvp>.g,.rsvp>.body,.rsvp>.tap2,.close>.g,.close>.body";
  var els=[].slice.call(document.querySelectorAll(sel)),cnt=new Map();
  els.forEach(function(e){var p=e.parentElement,n=cnt.get(p)||0;cnt.set(p,n+1);e.classList.add("rv");e.style.setProperty("--d",Math.min(n*.07,.35)+"s")});
  if(calm||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")})}
  else{var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(function(e){io.observe(e)})}
  if(calm)return;
  var arch=document.querySelector(".arch"),bg=arch.querySelector(".bgl"),ht=arch.querySelector(".ht"),cw=arch.querySelector(".cw"),cue=arch.querySelector(".cue");
  var P=[[".sk",.05],[".close .fl.l",-.1],[".close .fl.r",.08],[".rsb",.06],[".cd",.04]],par=[];
  P.forEach(function(p){document.querySelectorAll(p[0]).forEach(function(e){par.push({e:e,k:p[1],o:0})})});
  var sy=scrollY,run=0,rf=arch.querySelector(".rf");
  function sm(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
  function frame(t){
    run=0;var vh=innerHeight,target=scrollY;
    sy+=(target-sy)*.14;if(Math.abs(target-sy)<.15)sy=target;
    var inHero=sy<vh*1.3,p=Math.min(1,sy/(vh*.8));
    if(inHero){
      var fl=Math.sin(t*.0014);
      bg.style.transform="translate3d(0,"+(sy*.12).toFixed(2)+"px,0) scale(1.08)";
      ht.style.translate="0 "+(sy*.3).toFixed(2)+"px";ht.style.opacity=Math.max(0,1-sy/(vh*.65));
      cw.style.translate="0 "+(sy*.2-p*26+fl*3).toFixed(2)+"px";
      cw.style.scale=(1-p*.07).toFixed(4);
      cw.style.rotate=(fl*.35+p*1.4).toFixed(3)+"deg";
      cw.style.opacity=p>.001?(1-sm(.4,1,p)*.92).toFixed(3):"";
      if(rf)rf.style.translate=(Math.sin(t*.001)*1.8).toFixed(2)+"px "+(-p*12).toFixed(2)+"px";
      cue.style.opacity=Math.max(0,1-sy/140);
    }
    par.forEach(function(q){
      var r=q.e.getBoundingClientRect();if(r.bottom<-160||r.top>vh+160)return;
      var base=r.top-q.o+r.height/2;q.o=(base-vh/2)*-q.k;q.e.style.translate="0 "+q.o.toFixed(1)+"px";
    });
    if((inHero&&!document.hidden)||Math.abs(scrollY-sy)>.15)run=requestAnimationFrame(frame);
  }
  function kick(){if(!run)run=requestAnimationFrame(frame)}
  addEventListener("scroll",kick,{passive:true});addEventListener("resize",kick);document.addEventListener("visibilitychange",kick);kick();
})();
