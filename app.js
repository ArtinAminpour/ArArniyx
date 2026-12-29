
document.documentElement.classList.remove("no-js");
const menu=document.getElementById("menu"),nav=document.querySelector("nav");
menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open"));
const filters=document.querySelectorAll("[data-f]");
filters.forEach(b=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute("aria-pressed",x===b));
  document.querySelectorAll("[data-k]").forEach(w=>w.hidden=b.dataset.f!=="all"&&w.dataset.k!==b.dataset.f);
});
const form=document.getElementById("inquiry");
if(form){
  const want=new URLSearchParams(location.search).get("service");
  if([...form.service.options].some(o=>o.value===want))form.service.value=want;
  form.onsubmit=async e=>{
    e.preventDefault();
    const s=document.getElementById("status"),b=form.querySelector("button");
    b.disabled=true;s.textContent="در حال ارسال…";
    try{
      const r=await fetch(form.action,{method:"POST",body:new URLSearchParams(new FormData(form))});
      if(!r.ok)throw 0;
      const d=await r.json();
      form.reset();s.textContent="درخواست شما ثبت شد."+({sent:" ایمیل تأیید ارسال شد؛ پوشه اسپم را هم ببینید.",failed:" ارسال ایمیل تأیید انجام نشد، ولی درخواست شما محفوظ است."}[d.confirmation]||"");
    }catch{s.textContent="ارسال نشد. فیلدها و اتصال به سرور را بررسی کنید و دوباره بفرستید.";}
    b.disabled=false;
  };
}

if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll("main h2,.card,.steps li,.plans article,.founder,.rows article").forEach(el=>{el.classList.add("reveal");io.observe(el);});
  document.querySelectorAll(".card").forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px");});
}

const scene=document.querySelector(".scene");
if(scene&&matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){
  scene.onpointermove=e=>{const r=scene.getBoundingClientRect();
    scene.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*18+"deg");
    scene.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*14+"deg");};
  scene.onpointerleave=()=>scene.removeAttribute("style");
}
