(function(){
  "use strict";
  var root=document.documentElement;
  var $=function(s,c){return(c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var themeBtn=$("#themeBtn");
  if(themeBtn)themeBtn.addEventListener("click",function(){
    var next=root.dataset.theme==="dark"?"light":"dark";
    root.dataset.theme=next;
    try{localStorage.setItem("theme",next)}catch(e){}
  });
  var burger=$("#burger"),menu=$("#menu");
  if(burger&&menu){
    burger.addEventListener("click",function(){var open=menu.classList.toggle("open");burger.setAttribute("aria-expanded",String(open));});
    $$("#menu a").forEach(function(a){a.addEventListener("click",function(){menu.classList.remove("open");burger.setAttribute("aria-expanded","false");});});
  }
  var bar=$("#progress");
  function onScroll(){var h=document.documentElement;if(bar)bar.style.width=(100*h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)).toFixed(1)+"%";}
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  var items=$$(".reveal");
  if("IntersectionObserver"in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.1});
    items.forEach(function(el){io.observe(el);});
    var links=$$("#menu a");
    var sections=links.map(function(a){return $(a.getAttribute("href"))}).filter(Boolean);
    var so=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id);});});},{rootMargin:"-42% 0px -50% 0px"});
    sections.forEach(function(s){so.observe(s)});
  }else items.forEach(function(el){el.classList.add("in")});
  var year=$("#year");if(year)year.textContent=new Date().getFullYear();
})();