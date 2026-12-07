(function(){
 const target=new Date("2027-02-12T00:00:00+05:30").getTime();
 const keys=["days","hours","minutes","seconds"];
 function tick(){
  const d=target-Date.now();
  if(d<=0){keys.forEach(k=>document.querySelectorAll('[data-count="'+k+'"]').forEach(e=>e.textContent="00"));document.querySelectorAll("[data-count-note]").forEach(e=>e.textContent="The day is here! Let the celebrations begin.");return;}
  const v={days:Math.floor(d/86400000),hours:Math.floor(d%86400000/3600000),minutes:Math.floor(d%3600000/60000),seconds:Math.floor(d%60000/1000)};
  keys.forEach(k=>document.querySelectorAll('[data-count="'+k+'"]').forEach(e=>e.textContent=String(v[k]).padStart(2,"0")));
 }
 tick();setInterval(tick,1000);
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector("nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{nav.classList.toggle("open");toggle.setAttribute("aria-expanded",nav.classList.contains("open")?"true":"false")});}
 document.querySelectorAll('nav a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false")}));
 // Expand/collapse the full story. Delegation keeps the control reliable
 // even if the story markup is adjusted later.
 document.addEventListener("click",function(event){
  const button=event.target.closest(".story-toggle");
  if(!button)return;
  const fullStory=document.getElementById("full-story");
  if(!fullStory)return;
  const opening=fullStory.getAttribute("data-open")!=="true";
  fullStory.setAttribute("data-open",opening?"true":"false");
  fullStory.hidden=!opening;
  fullStory.style.display=opening?"block":"none";
  button.setAttribute("aria-expanded",opening?"true":"false");
  const label=button.querySelector("span:first-child");
  const icon=button.querySelector(".toggle-icon");
  if(label)label.textContent=opening?"Show less":"Read our full story";
  if(icon)icon.textContent=opening?"−":"＋";
 });
 const sections=[...document.querySelectorAll("main[id],section[id]")], links=[...document.querySelectorAll("nav a")];
 function active(){let current="home";sections.forEach(s=>{if(window.scrollY+140>=s.offsetTop)current=s.id});links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current));}
 window.addEventListener("scroll",active,{passive:true});active();
})();
