const st=document.createElement("style");st.textContent=".og{background:#18243E;color:#FFF8EC;border-radius:12px;padding:7px 9px;font-size:11px;font-weight:800;margin-bottom:8px}.tr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}.tb,.ch{border:2px solid #E7DCC8;background:#FFF8EC;color:#18243E;border-radius:11px;padding:6px 7px;font-weight:800;font-size:12px;cursor:pointer}.tb.on,.ch.on{background:#18243E;color:#fff;border-color:#18243E}.bst{position:absolute;width:116px;height:116px;border-radius:50%;border:6px solid #FF5A5F;opacity:0;pointer-events:none;z-index:4}.bst.go{animation:bo .42s ease-out forwards}@keyframes bo{0%{transform:scale(.85);opacity:.95}100%{transform:scale(1.9);opacity:0}}.sec{width:100%;max-width:390px;background:#fff;border:2px solid #E7DCC8;border-radius:22px;padding:15px;margin-top:12px;text-align:left;box-shadow:0 5px 0 #E7DCC8}.it{display:flex;gap:8px;align-items:flex-start;background:#FFF8EC;border:1px solid #E7DCC8;border-radius:12px;padding:7px 9px;margin:6px 0;font-size:12px}.stk{position:relative;width:40px;height:40px;flex:0 0 40px}.stk img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;border-radius:50%}.stk .bd{border-radius:0}";document.head.appendChild(st);
const p=document.querySelector(".panel"),stg=document.getElementById("stage"),ri=document.getElementById("ringImg"),m=document.getElementById("msg");document.body.style.alignContent="start";p.insertAdjacentHTML("afterbegin","<div class=og>Built to pay the people · OGs helped build the business · Bigger cash prizes coming as ad revenue scales</div><div class=tr id=tbar><button class=\"tb on\" data-t=1-Ring>1-Ring</button><button class=tb data-t=3-Ring>3-Ring</button><button class=tb data-t=10-Ring>10-Ring</button></div>");stg.insertAdjacentHTML("beforeend","<div class=bst id=bst></div>");p.insertAdjacentHTML("afterend","<div class=sec><h3 id=lh style=margin:0>1-Ring Lounge &amp; Rankings</h3><div style=display:flex;gap:8px;align-items:center;margin:8px><div class=stk><img id=av src=assets/avatars/beta-pioneer.png><img class=bd src=assets/borders/victor-1r.png></div><input id=un value=BetaPioneer maxlength=18 style=flex:1;padding:6px;border-radius:9px;border:2px solid #E7DCC8></div><div style=display:flex;gap:6px;margin-bottom:8px;font-size:11px;font-weight:800><button class=tb id=ms type=button>Mascot</button><label class=tb style=cursor:pointer>Photo Album<input id=ph type=file accept=image/* hidden></label></div><div id=rk></div><div id=cf style=max-height:190px;overflow-y:auto></div><input id=ci placeholder=\"Share a win or loss...\" style=width:100%;padding:7px;border-radius:9px;border:2px solid #E7DCC8;margin-top:6px><div style=display:flex;align-items:center;margin-top:6px;font-size:11px;font-weight:700><label><input id=as type=checkbox checked> Attach stop snap</label><button id=sd class=btn style=margin-left:auto>Post</button></div></div>");
const $=id=>document.getElementById(id),bst=$("bst"),fxs=new Set(),posts=[{u:"BetaPioneer",t:"1-Ring",a:"assets/avatars/beta-pioneer.png",x:"Locked in for beta rewards and the unbuyable 1-Ring Victor border.",s:null}];let tier="1-Ring",av="assets/avatars/beta-pioneer.png",best=null,snap=null,fc="#FF5A1F";const rr=()=>{$("rk").innerHTML="<div class=it style=align-items:center><b>#1</b><div class=stk><img src="+av+"><img class=bd src=assets/borders/victor-1r.png></div><div><b>"+(($("un").value||"BetaPioneer").trim())+"</b><div>"+tier+" · "+(best===null?"No stop yet":"Best: "+best+" px")+"</div></div></div>"};const rc=()=>{$("cf").innerHTML=posts.map(q=>"<div class=it><div class=stk><img src="+q.a+"><img class=bd src=assets/borders/victor-1r.png></div><div><b>"+q.u+" · "+q.t+"</b><div>"+q.x+"</div>"+(q.s?"<div style=display:flex;gap:6px;align-items:center;margin-top:4px;background:#fff;padding:4px;border-radius:8px;border:1px solid #E7DCC8><img src="+q.s.i+" style=width:32px;height:32px;border-radius:6px><div><b style=color:"+(q.s.w?"#059669":"#DC2626")+">"+(q.s.w?"WIN":"LOSS")+" · "+q.s.l+"</b><div>"+q.s.e+" px</div></div></div>":"")+"</div></div>").join("")};$("tbar").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;tier=b.dataset.t;document.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));$("lh").textContent=tier+" Lounge & Rankings";rr()};$("un").oninput=rr;$("ms").onclick=()=>{av="assets/avatars/beta-pioneer.png";$("av").src=av;rr()};$("ph").onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{av=r.result;$("av").src=av;rr()};r.readAsDataURL(f)};$("sd").onclick=()=>{const x=$("ci").value.trim();if(!x)return;posts.push({u:($("un").value||"BetaPioneer").trim(),t:tier,a:av,x,s:$("as").checked&&snap?snap:null});$("ci").value="";rc()};new MutationObserver(()=>{const mt=m.textContent.match(/([0-9.]+)\s*px/);if(!mt)return;const er=+mt[1],lbl=m.textContent.split("(")[0].trim(),win=er<=10;if(best===null||er<best)best=er.toFixed(2);const c=document.createElement("canvas");c.width=c.height=120;const k=c.getContext("2d");k.fillStyle="#FFF8EC";k.fillRect(0,0,120,120);const sc=(ri.style.transform.match(/scale\(([0-9.]+)\)/)||[1,0.5])[1],d=110*sc;if(ri.complete&&ri.naturalWidth)k.drawImage(ri,60-d/2,60-d/2,d,d);k.strokeStyle="#18243E";k.lineWidth=2;k.beginPath();k.arc(60,60,26,0,6.3);k.stroke();snap={i:c.toDataURL(),w:win,l:lbl,e:er.toFixed(2)};bst.style.borderColor=win?"#059669":"#FF5A5F";bst.classList.remove("go");void bst.offsetWidth;bst.classList.add("go");rr()}).observe(m,{childList:true});document.querySelector(".sec").insertAdjacentHTML("afterend","<div class=sec><h3 style=margin:0 0 8px>Cosmetic Shop (Multi-Pick)</h3><div id=fxb style=display:flex;gap:6px;flex-wrap:wrap><button class=ch data-fx=fire>Colored Fire</button><button class=ch data-fx=lightning>Lightning</button><button class=ch data-fx=dragon>Spiraling Dragon</button></div></div>");$("fxb").onclick=e=>{const b=e.target.closest("[data-fx]");if(!b)return;const k=b.dataset.fx;fxs.has(k)?fxs.delete(k):fxs.add(k);b.classList.toggle("on",fxs.has(k));const fl=[];if(fxs.has("fire"))fl.push("drop-shadow(0 0 12px "+fc+")");if(fxs.has("lightning"))fl.push("drop-shadow(0 0 14px #38BDF8)");if(fxs.has("dragon"))fl.push("drop-shadow(0 0 16px #10B981)");ri.style.filter=fl.join(" ")};rr();rc();
const sws=["#FF5A1F","#EC4899","#8B5CF6","#10B981"];$("fxb").insertAdjacentHTML("afterend","<div id=\"swc\" style=\"display:flex;gap:6px;align-items:center;margin:8px 0;font-size:11px;font-weight:800\"><span>Fire:</span>"+sws.map(c=>"<button type=\"button\" data-c=\""+c+"\" style=\"width:22px;height:22px;padding:0;border-radius:50%;border:2px solid #E7DCC8;cursor:pointer;background:"+c+"\"></button>").join("")+"</div><div style=\"font-size:11px;font-weight:700;opacity:.72\">Loaded rings: OG Ring (more unlock as PNGs are added to assets/rings/)</div>");$("swc").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;fc=b.dataset.c;b.parentNode.childNodes.forEach(x=>x.style.borderColor=x==b?"#000":"#E7DCC8");if(fxs.has("fire")){const fl=["drop-shadow(0 0 12px "+fc+")"];if(fxs.has("lightning"))fl.push("drop-shadow(0 0 14px #38BDF8)");if(fxs.has("dragon"))fl.push("drop-shadow(0 0 16px #10B981)");ri.style.filter=fl.join(" ")}};
try{try{const sv=JSON.parse(localStorage.getItem("ds_v1")||"null");if(sv){if(sv.u)$("un").value=sv.u;if(sv.av){av=sv.av;$("av").src=av}if(sv.best!=null)best=sv.best;if(Array.isArray(sv.p)&&sv.p.length){posts.length=0;sv.p.forEach(x=>posts.push(x))}if(sv.fc)fc=sv.fc;if(Array.isArray(sv.fx))sv.fx.forEach(k=>{fxs.add(k);const b=document.querySelector("[data-fx=\""+k+"\"]");if(b)b.classList.add("on")});const fl=[];if(fxs.has("fire"))fl.push("drop-shadow(0 0 12px "+fc+")");if(fxs.has("lightning"))fl.push("drop-shadow(0 0 14px #38BDF8)");if(fxs.has("dragon"))fl.push("drop-shadow(0 0 16px #10B981)");ri.style.filter=fl.join(" ");rr();rc()}}catch(e){}const saveDS=()=>{try{localStorage.setItem("ds_v1",JSON.stringify({u:$("un").value,av:av.length<200000?av:"assets/avatars/beta-pioneer.png",best,p:posts.slice(-15),fc,fx:[...fxs]}))}catch(e){}};["un","ms","ph","sd","fxb","swc"].forEach(id=>{const el=$(id);if(el)el.addEventListener("click",()=>setTimeout(saveDS,80))});$("un").addEventListener("input",saveDS);new MutationObserver(saveDS).observe(m,{childList:true});}catch(e){}

;(()=>{const H={"#ef4444":"hue-rotate(-42deg) saturate(1.4)","#38bdf8":"hue-rotate(165deg) saturate(1.3)","#10b981":"hue-rotate(95deg) saturate(1.3)","#a855f7":"hue-rotate(235deg) saturate(1.35)","#f59e0b":"hue-rotate(0deg) saturate(1.15)"};if(typeof ri!=="undefined"&&ri&&typeof fxs!=="undefined"&&fxs.has("fire")){const k=String(fc||"").trim().toLowerCase();const h=H[k]||"hue-rotate(45deg) saturate(1.3)";if(!ri.style.filter.includes("hue-rotate"))ri.style.filter=(ri.style.filter+" "+h).trim();}})();
;(()=>{
  const getMode=()=>{
    const b=[...document.querySelectorAll("button")].find(x=>/^(1|3|10)-Ring$/.test(x.textContent.trim())&&(x.classList.contains("on")||x.classList.contains("active")||getComputedStyle(x).backgroundColor!=="rgb(255, 255, 255)"));
    const m=b?parseInt(b.textContent,10):1;
    return m===3||m===10?m:1;
  };
  let mode=getMode(),runs=[],lastTxt="";
  oneclick=e=>{if(e.target.innerText=="START")lastTxt=""};
  const hud=document.createElement("div");
  hud.id="setHud";
  hud.style.cssText="text-align:center;font-weight:700;margin:6px 0;font-size:14px;";
  const anchor=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&/px\)|No stop yet/.test(el.textContent));
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(hud,anchor.nextSibling);
  const show=msg=>{hud.textContent=msg;};
  const reset=m=>{mode=m;runs=[];show(mode>1?mode+"-Ring: Stop 0/"+mode:"");};
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    const t=b.textContent.trim();
    if(/^(1|3|10)-Ring$/.test(t))reset(parseInt(t,10));
  });
  setInterval(()=>{
    const el=[...document.querySelectorAll("*")].find(x=>x.children.length===0&&x.id!=="setHud"&&/\(\d+(\.\d+)?\s*px\)/.test(x.textContent));
    if(!el)return;
    const txt=el.textContent.trim();
    if(txt===lastTxt)return;
    lastTxt=txt;
    if(mode===1)return;
    const mt=txt.match(/\((\d+(?:\.\d+)?)\s*px\)/);
    if(!mt)return;
    const val=parseFloat(mt[1]);
    runs.push(val);
    if(runs.length<mode){
      show(mode+"-Ring: Stop "+runs.length+"/"+mode+" · Last "+val.toFixed(2)+" px");
    }else{
      const avg=runs.reduce((a,b)=>a+b,0)/mode;
      show(mode+"-Ring Avg: "+avg.toFixed(2)+" px ("+runs.map(v=>v.toFixed(1)).join(", ")+")");
      if(typeof best==="undefined"||best===null||avg<best){
        best=Number(avg.toFixed(2));
        if(typeof saveDS==="function")saveDS();
        if(typeof rr==="function")rr();
      }
      runs=[];
    }
  },150);
})();
;(()=>{
  const place=()=>{
    const hud=document.getElementById("setHud");
    const row=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&el.textContent.trim()==="#1");
    const card=row&&row.parentElement&&row.parentElement.parentElement;
    if(hud&&card){
      hud.style.cssText="text-align:left;font-weight:700;margin:4px 0 8px;padding:6px 10px;border-radius:10px;background:#fef3c7;color:#111827;font-size:13px;";
      if(hud.parentElement!==card)card.insertBefore(hud,row.parentElement);
    }
  };
  place();
  setInterval(place,400);
})();
;(()=>{
  const syncHud=()=>{
    const hud=document.getElementById("setHud");
    const row=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&el.textContent.trim()==="#1");
    const card=row&&row.parentElement&&row.parentElement.parentElement;
    if(!hud||!card)return;
    hud.style.cssText="display:block;text-align:left;font-weight:700;margin:4px 0 8px;padding:6px 10px;border-radius:10px;background:#fef3c7;color:#111827;font-size:13px;";
    if(hud.parentElement!==card)card.insertBefore(hud,row.parentElement);
    if(!hud.textContent.trim()){
      const h=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&/Lounge & Rankings/.test(el.textContent));
      const m=h&&h.textContent.match(/^(3|10)-Ring/);
      hud.textContent=m?m[1]+"-Ring: Stop 0/"+m[1]:"1-Ring mode (pick 3-Ring or 10-Ring for set avg)";
    }
  };
  syncHud();
  setInterval(syncHud,300);
})();
;(()=>{
  const fillHud=()=>{
    const hud=document.getElementById("setHud");
    if(!hud||hud.textContent.trim())return;
    const h=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&/Lounge & Rankings/.test(el.textContent));
    const m=h&&h.textContent.match(/^(3|10)-Ring/);
    hud.textContent=m?m[1]+"-Ring: Stop 0/"+m[1]:"1-Ring mode (pick 3-Ring or 10-Ring for set avg)";
  };
  fillHud();
  setInterval(fillHud,300);
})();
;(()=>{
  const KEY="ds_bests_v1";
  let sb={b3:null,b10:null};
  try{
    const raw=JSON.parse(localStorage.getItem(KEY)||"null");
    if(raw&&typeof raw==="object")sb={b3:raw.b3??null,b10:raw.b10??null};
  }catch(e){}
  const saveSB=()=>{try{localStorage.setItem(KEY,JSON.stringify(sb));}catch(e){}};
  let lastAvg="";
  const update=()=>{
    const hud=document.getElementById("setHud");
    if(!hud||!hud.parentElement)return;
    const txt=hud.textContent.trim();
    const mt=txt.match(/^(3|10)-Ring Avg:\s*(\d+(?:\.\d+)?)\s*px/);
    if(mt&&txt!==lastAvg){
      lastAvg=txt;
      const mode=mt[1],val=Number(parseFloat(mt[2]).toFixed(2));
      if(mode==="3"&&(sb.b3===null||val<sb.b3)){sb.b3=val;saveSB();}
      if(mode==="10"&&(sb.b10===null||val<sb.b10)){sb.b10=val;saveSB();}
    }
    let bar=document.getElementById("modeBests");
    if(!bar){
      bar=document.createElement("div");
      bar.id="modeBests";
      bar.style.cssText="font-size:12px;font-weight:600;color:#4b5563;margin:-4px 0 8px;padding:0 4px;";
      hud.parentElement.insertBefore(bar,hud.nextSibling);
    }
    const s3=sb.b3!==null?sb.b3.toFixed(2)+" px":"--";
    const s10=sb.b10!==null?sb.b10.toFixed(2)+" px":"--";
    bar.textContent="3-Ring Best Avg: "+s3+" · 10-Ring Best Avg: "+s10;
  };
  update();
  setInterval(update,250);
})();
;(()=>{
  const tick=()=>{
    const r=document.getElementById("ringImg");
    if(r&&r.parentElement){
      const box=r.parentElement;
      if(getComputedStyle(box).position==="static")box.style.position="relative";
      let g=document.getElementById("cleanGuide");
      if(!g){
        g=document.createElement("div");
        g.id="cleanGuide";
        g.style.cssText="position:absolute;border:3px solid #38bdf8;border-radius:50%;pointer-events:none;box-sizing:border-box;transform:translate(-50%,-50%);";
        box.appendChild(g);
      }
      const clean=r.style.opacity==="0";
      g.style.display=clean?"block":"none";
      if(clean){
        const br=box.getBoundingClientRect();
        const rr=r.getBoundingClientRect();
        g.style.left=(rr.left-br.left+rr.width/2)+"px";
        g.style.top=(rr.top-br.top+rr.height/2)+"px";
        g.style.width=rr.width+"px";
        g.style.height=rr.height+"px";
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
;(()=>{
  const KEY="ds_taps_v1";
  const TIERS=[100,500,1000,5000,10000];
  let st={taps:0,unlocked:[]};
  try{
    const raw=JSON.parse(localStorage.getItem(KEY)||"null");
    if(raw&&typeof raw==="object"){
      st.taps=Number(raw.taps)||0;
      st.unlocked=Array.isArray(raw.unlocked)?raw.unlocked:[];
    }
  }catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
  const render=()=>{
    const anchor=document.getElementById("modeBests")||document.getElementById("setHud");
    if(!anchor||!anchor.parentElement)return;
    let bar=document.getElementById("tapMilestones");
    if(!bar){
      bar=document.createElement("div");
      bar.id="tapMilestones";
      bar.style.cssText="font-size:12px;font-weight:600;color:#4b5563;margin:-4px 0 8px;padding:0 4px;";
      anchor.parentElement.insertBefore(bar,anchor.nextSibling);
    }
    const next=TIERS.find(t=>st.taps<t);
    const goal=next?("Next ring: "+st.taps+"/"+next+" taps"):"All tap rings unlocked";
    bar.textContent="Taps: "+st.taps+" · "+goal+" ("+st.unlocked.length+"/"+TIERS.length+")";
  };
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b||!/^(STOP|TAP)$/i.test(b.textContent.trim()))return;
    st.taps+=1;
    TIERS.forEach(t=>{
      const id="tap-"+t;
      if(st.taps>=t&&!st.unlocked.includes(id))st.unlocked.push(id);
    });
    save();
    render();
  });
  render();
  setInterval(render,400);
})();
;(()=>{
  const KEY="ds_shop_v1";
  const CATALOG=[
    {id:"og",name:"OG Ring",file:"assets/rings/og.png",price:"Free",tier:"free",filter:""},
    {id:"tap-100",name:"Spark 100",file:"assets/rings/tap-100.png",price:"100 taps",tier:"tap",need:100,filter:"hue-rotate(30deg) saturate(1.35)"},
    {id:"tap-500",name:"Pulse 500",file:"assets/rings/tap-500.png",price:"500 taps",tier:"tap",need:500,filter:"hue-rotate(95deg) saturate(1.35)"},
    {id:"tap-1000",name:"Cobalt 1K",file:"assets/rings/tap-1000.png",price:"1,000 taps",tier:"tap",need:1000,filter:"hue-rotate(165deg) saturate(1.4)"},
    {id:"tap-5000",name:"Royal 5K",file:"assets/rings/tap-5000.png",price:"5,000 taps",tier:"tap",need:5000,filter:"hue-rotate(235deg) saturate(1.4)"},
    {id:"tap-10000",name:"Apex 10K",file:"assets/rings/tap-10000.png",price:"10,000 taps",tier:"tap",need:10000,filter:"hue-rotate(-42deg) saturate(1.5)"},
    {id:"crimson",name:"Crimson Edge",file:"assets/rings/crimson.png",price:"$0.99",tier:"paid",filter:"hue-rotate(-38deg) saturate(1.45)"},
    {id:"glacier",name:"Glacier Core",file:"assets/rings/glacier.png",price:"$0.99",tier:"paid",filter:"hue-rotate(155deg) saturate(1.3)"},
    {id:"bundle-pro",name:"Pro Ring Bundle",file:"assets/rings/bundle-pro.png",price:"$19.99",tier:"bundle",filter:"hue-rotate(205deg) saturate(1.45)"},
    {id:"pass-50",name:"50-Ring Pass",file:"assets/rings/pass-50.png",price:"$39.99",tier:"sub",filter:"hue-rotate(285deg) saturate(1.5)"}
  ];
  let shop={owned:["og"],equipped:"og"};
  try{
    const raw=JSON.parse(localStorage.getItem(KEY)||"null");
    if(raw&&typeof raw==="object"){
      shop.owned=Array.isArray(raw.owned)&&raw.owned.length?raw.owned:["og"];
      shop.equipped=raw.equipped||"og";
    }
  }catch(e){}
  const saveShop=()=>{try{localStorage.setItem(KEY,JSON.stringify(shop));}catch(e){}};
  const getTaps=()=>{
    try{
      const t=JSON.parse(localStorage.getItem("ds_taps_v1")||"null");
      return t&&Number(t.taps)||0;
    }catch(e){return 0;}
  };
  const isOwned=item=>{
    if(item.tier==="free"||shop.owned.includes(item.id))return true;
    if(item.tier==="tap"&&getTaps()>=item.need)return true;
    return false;
  };
  const applySkin=item=>{
    const r=document.getElementById("ringImg");
    if(!r)return;
    if(!r.dataset.ogSrc)r.dataset.ogSrc=r.getAttribute("src")||"";
    const probe=new Image();
    probe.onload=()=>{r.src=item.file;};
    probe.onerror=()=>{if(r.dataset.ogSrc)r.src=r.dataset.ogSrc;};
    probe.src=item.file;
    const base=r.style.filter.replace(/hue-rotate\([^)]*\)\s*saturate\([^)]*\)/g,"").trim();
    r.style.filter=(base+" "+(item.filter||"")).trim();
  };
  const renderStore=()=>{
    const heading=[...document.querySelectorAll("*")].find(el=>el.children.length===0&&/Cosmetic Shop/.test(el.textContent));
    const card=heading&&heading.parentElement;
    if(!card)return;
    let box=document.getElementById("ringStore");
    if(!box){
      box=document.createElement("div");
      box.id="ringStore";
      box.style.cssText="margin-top:10px;max-height:240px;overflow-y:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:6px 6px 12px;border:1px solid #e5e7eb;border-radius:12px;background:#fffbeb;";
      card.appendChild(box);
    }
    const ogSrc=(document.getElementById("ringImg")||{}).src||"";
    box.innerHTML="";
    CATALOG.forEach(item=>{
      const owned=isOwned(item);
      const eq=shop.equipped===item.id;
      const tile=document.createElement("div");
      tile.style.cssText="border:1px solid "+(eq?"#0f172a":"#e5e7eb")+";border-radius:10px;padding:8px;background:#fff;text-align:center;font-size:12px;";
      const img=document.createElement("img");
      img.src=ogSrc||"";
      img.onerror=()=>{img.onerror=null;if(ogSrc)img.src=ogSrc;};
      img.style.cssText="width:46px;height:46px;object-fit:contain;margin:0 auto 4px;display:block;filter:"+(item.filter||"none")+";";
      const nm=document.createElement("div");
      nm.style.cssText="font-weight:700;color:#111827;";
      nm.textContent=item.name;
      const pr=document.createElement("div");
      pr.style.cssText="font-size:11px;color:#4b5563;margin:2px 0 6px;";
      pr.textContent=eq?"Equipped":(owned?"Owned":item.price);
      const row=document.createElement("div");
      row.style.cssText="display:flex;gap:4px;justify-content:center;";
      const pv=document.createElement("button");
      pv.textContent="Preview";
      pv.style.cssText="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;";
      pv.onclick=()=>applySkin(item);
      row.appendChild(pv);
      if(owned){
        const b=document.createElement("button");
        b.textContent=eq?"Active":"Equip";
        b.style.cssText="font-size:11px;padding:3px 6px;border-radius:6px;border:0;background:#0f172a;color:#fff;";
        b.onclick=()=>{shop.equipped=item.id;saveShop();applySkin(item);renderStore();};
        row.appendChild(b);
      }else if(item.tier!=="tap"){
        const b=document.createElement("button");
        b.textContent="Buy";
        b.style.cssText="font-size:11px;padding:3px 6px;border-radius:6px;border:0;background:#ef4444;color:#fff;";
        b.onclick=()=>{if(!shop.owned.includes(item.id))shop.owned.push(item.id);shop.equipped=item.id;saveShop();applySkin(item);renderStore();};
        row.appendChild(b);
      }
      tile.appendChild(img);
      tile.appendChild(nm);
      tile.appendChild(pr);
      tile.appendChild(row);
      box.appendChild(tile);
    });
  };
  const startItem=CATALOG.find(x=>x.id===shop.equipped);
  if(startItem&&startItem.id!=="og")setTimeout(()=>applySkin(startItem),120);
  renderStore();
  setInterval(()=>{if(!document.getElementById("ringStore"))renderStore();},500);
})();
onclick=e=>{t=e.target;p=t.parentNode;if(p&&/Fire:/.test(p.parentNode.innerText))[...p.children].map(c=>c.style.outline=c==t?"3px solid":0)}
