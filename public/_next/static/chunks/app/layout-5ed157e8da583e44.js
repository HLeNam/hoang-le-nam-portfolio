(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[177],{3673:()=>{},6549:(e,t,n)=>{"use strict";n.d(t,{DX:()=>s,EF:()=>o,Oe:()=>i,ei:()=>a,gt:()=>r});let r=[{name:"projects",href:"/projects"},{name:"work & education",href:"/experience"},{name:"about",href:"/#about"},{name:"skills",href:"/#skills"}],a="hoanglenam0905@gmail.com",i="https://github.com/HLeNam",s="https://www.linkedin.com/in/lenam-hoang/",o="/documents/Hoang-Le-Nam-CV.pdf"},7080:(module,exports,require)=>{"use strict";
  require.d(exports,{default:()=>Navigation,activeForPath:()=>activeForPath,activeForSections:()=>activeForSections});
  const React=require(2115),Link=require.n(require(2619))();
  const {usePathname}=require(63),{requestScroll}=require(8707);
  const navigationTree=["$","div",null,{"className":"site-navigation","data-nav-root":"true","children":[["$","header",null,{"className":"site-mobile-header","children":[["$","div",null,{"className":"site-mobile-bar","children":[["$","a",null,{"href":"/","className":"site-nav-brand","data-nav-href":"/","aria-label":"Hoang Le Nam — Home","children":"HLeNam"}],["$","button",null,{"id":"site-menu-toggle","type":"button","className":"site-menu-toggle","aria-controls":"site-mobile-menu","aria-label":"Open menu","aria-expanded":false,"data-nav-toggle":"true","children":[["$","span",null,{"data-nav-menu-label":"true","children":"Menu"}],["$","span",null,{"className":"site-menu-icon","aria-hidden":"true","children":"+"}]]}]]}],["$","div",null,{"className":"site-mobile-progress","role":"progressbar","aria-label":"Page scroll progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":0,"data-nav-progressbar":"true","children":["$","div",null,{"className":"site-scroll-fill","style":{"transform":"scaleX(0)"},"data-nav-progress":"horizontal","aria-hidden":"true"}]}],["$","nav",null,{"id":"site-mobile-menu","className":"site-mobile-menu","hidden":true,"inert":true,"aria-label":"Primary","data-nav-mobile-menu":"true","data-active":"home","data-lenis-prevent":"","children":[["$","ul",null,{"className":"site-nav-items","children":[["$","li",null,{"children":["$","a",null,{"href":"/","className":"site-nav-link","data-nav-item":"home","data-nav-href":"/","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"01"}],["$","span",null,{"className":"site-nav-label","children":"Home"}]]}]}],["$","li",null,{"children":["$","a",null,{"href":"/#about","className":"site-nav-link","data-nav-item":"about","data-nav-href":"/#about","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"02"}],["$","span",null,{"className":"site-nav-label","children":"About"}]]}]}],["$","li",null,{"children":["$","a",null,{"href":"/#work","className":"site-nav-link","data-nav-item":"work","data-nav-href":"/#work","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"03"}],["$","span",null,{"className":"site-nav-label","children":"Work"}]]}]}],["$","li",null,{"children":["$","a",null,{"href":"/#projects","className":"site-nav-link","data-nav-item":"projects","data-nav-href":"/#projects","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"04"}],["$","span",null,{"className":"site-nav-label","children":"Projects"}]]}]}],["$","li",null,{"children":["$","a",null,{"href":"/#skills","className":"site-nav-link","data-nav-item":"skills","data-nav-href":"/#skills","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"05"}],["$","span",null,{"className":"site-nav-label","children":"Skills"}]]}]}],["$","li",null,{"children":["$","a",null,{"href":"/#contact","className":"site-nav-link","data-nav-item":"contact","data-nav-href":"/#contact","children":[["$","span",null,{"className":"site-nav-index","aria-hidden":"true","children":"06"}],["$","span",null,{"className":"site-nav-label","children":"Contact"}]]}]}]]}],["$","div",null,{"className":"site-nav-footer","children":[["$","a",null,{"href":"/documents/Hoang-Le-Nam-CV.pdf","target":"_blank","rel":"noopener noreferrer","aria-label":"Open resume PDF in a new tab","children":["Resume",["$","span",null,{"aria-hidden":"true","children":"↓"}]]}]]}]]}]]}]]}];
  function activeForPath(path){return path.startsWith("/projects")?"projects":path==="/experience"?"work":"home";}
  function activeForSections(path,sections,line){
    if(path!=="/")return activeForPath(path);
    let active="home";
    for(const section of sections)if(section.top<=line)active=section.id;
    return active;
  }
  function Navigation(){
    const pathname=usePathname();
    const [active,setActive]=React.useState(()=>activeForPath(pathname));
    const [progress,setProgress]=React.useState(0),[open,setOpen]=React.useState(false);
    const rootRef=React.useRef(null),toggleRef=React.useRef(null);
    React.useEffect(()=>{
      setOpen(false);setActive(activeForPath(pathname));
      let frame=null,compact=window.innerWidth<768;
      function read(){
        frame=null;
        const distance=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
        const next=distance>0?Math.round(Math.max(0,Math.min(1,window.scrollY/distance))*100):0;
        setProgress(previous=>previous===next?previous:next);
        const sections=["home","about","work","projects","skills","contact"].map(id=>{const section=document.getElementById(id);return section?{id,top:section.getBoundingClientRect().top}:null}).filter(Boolean);
        const selected=distance>0&&window.scrollY>=distance-2&&pathname==="/"?"contact":activeForSections(pathname,sections,Math.min(200,window.innerHeight*.3));
        setActive(previous=>previous===selected?previous:selected);
      }
      function schedule(){if(frame===null)frame=requestAnimationFrame(read);}
      function resize(){const next=window.innerWidth<768;if(next!==compact){compact=next;setOpen(false);}schedule();}
      function history(){setOpen(false);schedule();}
      const smooth=window.__lenis;
      smooth?.on("scroll",schedule);
      window.addEventListener("scroll",schedule,{passive:true});
      window.addEventListener("resize",resize);window.addEventListener("hashchange",schedule);
      window.addEventListener("popstate",history);
      schedule();
      return()=>{if(frame!==null)cancelAnimationFrame(frame);smooth?.off("scroll",schedule);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",resize);window.removeEventListener("hashchange",schedule);window.removeEventListener("popstate",history);};
    },[pathname]);
    React.useEffect(()=>{
      if(!open)return;
      function key(event){if(event.key==="Escape"){setOpen(false);toggleRef.current?.focus();}}
      function outside(event){if(rootRef.current&&!rootRef.current.contains(event.target))setOpen(false);}
      document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);document.addEventListener("focusin",outside);
      return()=>{document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside);};
    },[open]);
    function navigate(event,href){
      if(event.defaultPrevented||(event.button!=null&&event.button!==0)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      setOpen(false);
      const url=new URL(href,window.location.href);
      const keyboard=event.detail===0;
      if(url.pathname===pathname){
        event.preventDefault();
        if(url.href!==window.location.href)window.history.pushState(null,"",url.pathname+url.search+url.hash);
        requestScroll(href,keyboard);
      }else{
        // Let the retained Next Link perform routing with its scroll=false prop.
        requestScroll(href,keyboard);
      }
    }
    function render(node,index=0){
      if(node===null||typeof node!=="object")return node;
      if(node[0]!=="$")return node.map((child,i)=>render(child,i));
      const [,tag,key,original]=node;
      let {children,...props}=original;
      if("data-active" in props)props["data-active"]=active;
      if(props["data-nav-root"])props.ref=rootRef;
      if(props["data-nav-item"]){
        if(props["data-nav-item"]===active)props["aria-current"]=pathname==="/"&&active!=="home"?"location":"page";
        else delete props["aria-current"];
      }
      if(props["data-nav-progressbar"])props["aria-valuenow"]=progress;
      if(props["data-nav-progress"])props.style={transform:"scaleX("+(progress/100)+")"};
      if(props["data-nav-toggle"]){props.ref=toggleRef;props.onClick=()=>setOpen(value=>!value);props["aria-expanded"]=open;props["aria-label"]=open?"Close menu":"Open menu";}
      if(props["data-nav-menu-label"])children=open?"Close":"Menu";
      if(props["data-nav-mobile-menu"]){props.hidden=!open;props.inert=!open;}
      if(props["data-nav-href"])props.onClick=event=>navigate(event,props["data-nav-href"]);
      const component=tag==="a"&&props.href?.startsWith("/")&&!props.target&&!props.href.endsWith(".pdf")?Link:tag;
      if(component===Link)props.scroll=false;
      const rendered=Array.isArray(children)&&children[0]!=="$"?children.map((child,i)=>render(child,i)):[render(children??null)];
      return React.createElement(component,{...props,key:key??index},...rendered);
    }
    return render(navigationTree);
  }
}
,7277:(e,t,n)=>{"use strict";n.d(t,{default:()=>o});var r=n(5155),a=n(2115),i=n(6497),s=n(1211);function o(e){let{children:t}=e,[n,o]=(0,a.useState)("loading"),[l,c]=(0,a.useState)(0),d=(0,a.useRef)(!1),u=(0,a.useRef)(!1),m=(0,a.useRef)([]),f=(0,a.useRef)(null),h=(0,a.useRef)(0),p=(0,a.useRef)(null),x=(0,a.useRef)(0),v=(0,a.useCallback)(()=>{if(!d.current||!u.current)return;c(1),x.current=1;let e=setTimeout(()=>{o("reveal"),document.body.classList.add("loaded")},120),t=setTimeout(()=>{o("done")},480);m.current.push(e,t)},[]);return(0,a.useEffect)(()=>("loading"===n?document.documentElement.style.overflow="hidden":"done"===n&&(document.documentElement.style.overflow=""),()=>{document.documentElement.style.overflow=""}),[n]),(0,a.useEffect)(()=>{if("done"===n)return;let e=0,t=n=>{let r=e?(n-e)/1e3:.016;if(e=n,h.current+=r,f.current){let e=function(e,t){let n=1-e,r=Math.min(e/.08,1)*Math.min((1-e)/.08,1),a=[];for(let e=0;e<=60;e++){let i=e/60,s=Math.max(0,Math.min(1,n+(.045*Math.sin(i*Math.PI*5+3*t)+.018*Math.sin(i*Math.PI*7+5.5*t+1.2)+.008*Math.sin(i*Math.PI*12+8*t+3))*r));a.push("".concat(i.toFixed(4),",").concat(s.toFixed(4)))}return"M".concat(a.join(" L")," L1,1 L0,1 Z")}(x.current,h.current);f.current.setAttribute("d",e)}p.current=requestAnimationFrame(t)};return p.current=requestAnimationFrame(t),()=>{p.current&&cancelAnimationFrame(p.current)}},[n]),(0,a.useEffect)(()=>{var e,t;let n;if((null==(e=(t=window).matchMedia)?void 0:e.call(t,"(prefers-reduced-motion: reduce)").matches)===!0){document.body.classList.add("loaded"),c(1),x.current=1,o("done");return}let r=()=>{d.current=!0,v()};"complete"===document.readyState?r():window.addEventListener("load",r);let a=performance.now(),i=e=>{let t=Math.min((e-a)/1200,1),r=1-Math.pow(1-t,3);c(r),x.current=r,t<1?n=requestAnimationFrame(i):(u.current=!0,v())};n=requestAnimationFrame(i);let s=m.current;return()=>{cancelAnimationFrame(n),window.removeEventListener("load",r),s.forEach(clearTimeout)}},[v]),(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.N,{children:"done"!==n&&(0,r.jsxs)(s.P.div,{className:"fixed inset-0 z-[9999]",style:{height:"100dvh"},role:"status","aria-label":"Loading the site",initial:{opacity:1},exit:{opacity:0},transition:{duration:.5,ease:"easeOut"},children:[(0,r.jsx)("div",{className:"grain-overlay absolute inset-0 bg-[#333333]"}),(0,r.jsx)("svg",{className:"pointer-events-none",style:{position:"absolute",width:0,height:0},"aria-hidden":"true",children:(0,r.jsx)("defs",{children:(0,r.jsx)("clipPath",{id:"wave-clip",clipPathUnits:"objectBoundingBox",children:(0,r.jsx)("path",{ref:f,d:"M0,0 L0,0 L0,1 Z"})})})}),(0,r.jsx)("div",{className:"relative z-10 flex h-full w-full items-center justify-center",children:(0,r.jsxs)("div",{className:"relative select-none",children:[(0,r.jsx)("span",{className:"block font-extenda text-[clamp(3rem,14vw,10rem)] uppercase leading-none text-white/[0.15]","aria-hidden":"true",children:"HLENAM"}),(0,r.jsx)("span",{className:"absolute inset-0 font-extenda text-[clamp(3rem,14vw,10rem)] uppercase leading-none text-white",style:{clipPath:"url(#wave-clip)",WebkitClipPath:"url(#wave-clip)"},"aria-hidden":"true",children:"HLENAM"})]})}),(0,r.jsx)("div",{className:"absolute bottom-0 left-0 right-0 z-10 h-[3px] bg-white/5",children:(0,r.jsx)("div",{className:"h-full origin-left bg-white/50",style:{transform:"scaleX(".concat(l,")"),willChange:"transform"}})})]})}),(0,r.jsx)("div",{style:{opacity:+("done"===n),transition:"done"===n?"opacity 0.4s ease-out":"none",visibility:"done"===n?"visible":"hidden"},children:t})]})}},8284:(e,t,n)=>{Promise.resolve().then(n.t.bind(n,7983,23)),Promise.resolve().then(n.t.bind(n,6157,23)),Promise.resolve().then(n.t.bind(n,2019,23)),Promise.resolve().then(n.t.bind(n,7126,23)),Promise.resolve().then(n.t.bind(n,3673,23)),Promise.resolve().then(n.bind(n,7277)),Promise.resolve().then(n.bind(n,7080)),Promise.resolve().then(n.bind(n,8707))},8707:(module,exports,require)=>{"use strict";
  require.d(exports,{default:()=>SmoothNavigation,requestScroll:()=>requestScroll});
  const React=require(2115),Lenis=require(2691).A,{usePathname}=require(63);
  let pending=null,notify=null;
  function requestScroll(href,focus=false){pending={href,focus};notify?.();}
  function SmoothNavigation(){
    const pathname=usePathname(),previous=React.useRef(pathname),controller=React.useRef(null);
    React.useEffect(()=>{
      const motion=window.matchMedia?.("(prefers-reduced-motion: reduce)");
      const lenis=new Lenis({duration:.9,easing:value=>1-Math.pow(1-value,3),touchMultiplier:1,wheelMultiplier:.95,smoothWheel:!motion?.matches,autoResize:true});
      const originalScroll=lenis.scrollTo.bind(lenis);
      lenis.scrollTo=(target,options={})=>originalScroll(target,{...options,immediate:Boolean(motion?.matches||options.immediate)});
      window.__lenis=lenis;
      let frame=null,settleFrame=null,animation=null,historyNavigation=false;
      function tick(time){lenis.raf(time);frame=requestAnimationFrame(tick);}
      frame=requestAnimationFrame(tick);
      function focusTarget(target){
        if(!target?.isConnected)return;
        const heading=target.querySelector?.("h1,h2")||target;
        const added=!heading.hasAttribute("tabindex");
        if(added)heading.setAttribute("tabindex","-1");
        heading.focus({preventScroll:true});
        if(added)heading.addEventListener("blur",()=>heading.removeAttribute("tabindex"),{once:true});
      }
      function stopSettling(){if(settleFrame!==null)cancelAnimationFrame(settleFrame);settleFrame=null;}
      function settle(intent,fromRoute=false){
        stopSettling();let attempts=0;
        const url=new URL(intent.href,window.location.href);
        let id="";
        try{id=decodeURIComponent(url.hash.slice(1));}catch{return;}
        function ready(){
          settleFrame=null;
          if(url.pathname!==window.location.pathname)return;
          const target=id?document.getElementById(id):null;
          const main=document.getElementById("main-content");
          if(!main||(id&&!target)||document.documentElement.style.overflow==="hidden"){
            if(++attempts<180)settleFrame=requestAnimationFrame(ready);
            return;
          }
          lenis.resize?.();
          if(fromRoute&&id)lenis.scrollTo(0,{immediate:true});
          const options={duration:.85,offset:id&&window.innerWidth<768?-68:id?-16:0,
            immediate:Boolean(motion?.matches||(fromRoute&&!id)),
            onComplete:()=>{if(intent.focus)focusTarget(target||main);}};
          lenis.scrollTo(target||0,options);
          if(options.immediate&&intent.focus)focusTarget(target||main);
        }
        settleFrame=requestAnimationFrame(ready);
      }
      function consume(){
        if(!pending)return false;
        const url=new URL(pending.href,window.location.href);
        if(url.pathname!==window.location.pathname)return false;
        const intent=pending;pending=null;settle(intent);return true;
      }
      notify=()=>{historyNavigation=false;consume();};
      function enter(){
        animation?.cancel();animation=null;
        if(motion?.matches)return;
        const main=document.getElementById("main-content");
        // Opacity keeps fixed Projects canvases in the viewport containing block.
        animation=main?.animate?.([{opacity:.6},{opacity:1}],{duration:220,easing:"cubic-bezier(.16,1,.3,1)"})||null;
      }
      controller.current={routeChanged(changed){
        stopSettling();
        if(changed){
          if(historyNavigation){pending=null;historyNavigation=false;enter();return;}
          if(pending&&new URL(pending.href,window.location.href).pathname===window.location.pathname){const intent=pending;pending=null;settle(intent,true);}
          else if(window.location.hash)settle({href:window.location.href,focus:false});
          enter();
        }else if(!consume()&&window.location.hash)settle({href:window.location.href,focus:false},true);
      }};
      function pop(){historyNavigation=true;pending=null;stopSettling();lenis.reset?.();}
      function preference(){
        lenis.options.smoothWheel=!motion?.matches;
        if(motion?.matches){animation?.cancel();animation=null;lenis.scrollTo(window.scrollY,{immediate:true});}
      }
      function anchors(event){
        if(event.defaultPrevented||(event.button!=null&&event.button!==0)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        const anchor=event.target.closest?.('a[href^="#"],a[href^="/#"]');
        if(!anchor||anchor.target==="_blank"||anchor.hasAttribute("download"))return;
        const href=anchor.getAttribute("href"),url=new URL(href,window.location.href);
        if(!url.hash||url.pathname!==window.location.pathname)return;
        event.preventDefault();
        if(url.href!==window.location.href)window.history.pushState(null,"",url.pathname+url.search+url.hash);
        historyNavigation=false;settle({href,focus:event.detail===0});
      }
      document.addEventListener("click",anchors);
      window.addEventListener("popstate",pop);
      motion?.addEventListener?.("change",preference);
      return()=>{
        cancelAnimationFrame(frame);stopSettling();animation?.cancel();lenis.destroy();
        if(window.__lenis===lenis)delete window.__lenis;
        notify=null;controller.current=null;
        document.removeEventListener("click",anchors);window.removeEventListener("popstate",pop);motion?.removeEventListener?.("change",preference);
      };
    },[]);
    React.useEffect(()=>{const changed=previous.current!==pathname;previous.current=pathname;controller.current?.routeChanged(changed);},[pathname]);
    return null;
  }
}
},e=>{e.O(0,[212,619,947,175,441,255,358],()=>e(e.s=8284)),_N_E=e.O()}]);