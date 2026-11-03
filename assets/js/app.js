(()=>{const w=[{image:"/assets/images/hazor-studio-ai-select-subject.webp",alt:"AI subject selection in Hazor Studio",width:1125,height:863},{image:"/assets/images/hazor-studio-ai-remove-background.webp",alt:"Background removal in Hazor Studio",width:1125,height:863},{image:"/assets/images/hazor-studio-upscaling-preview-02.webp",alt:"AI upscaling result in Hazor Studio",width:600,height:460},{image:"/assets/images/hazor-studio-generative-fill-preview-02.webp",alt:"Generative Fill result in Hazor Studio",width:600,height:460},{image:"/assets/images/hazor-studio-ai-workflow-preview-02.webp",alt:"AI editing assistant workflow in Hazor Studio",width:600,height:460}],p=()=>{const o=Array.from(document.querySelectorAll(".hz-tool")),t=document.querySelector("#hz-preview-image");if(o.length===0||!t)return;let i=0,r;const a=d=>{i=d,o.forEach((u,m)=>{const l=m===d,g=u.querySelector(".hz-desc"),e=u.parentElement?.querySelector(".hz-bar");u.setAttribute("aria-pressed",String(l)),u.style.color=l?"#f2f4f8":"#7d8598",g&&(g.style.display=l?"block":"none"),e&&(e.style.display=l?"block":"none",e.style.animation="none",e.offsetWidth,e.style.animation="hz-progress 7s linear both")});const n=w[d];t.src=n.image,t.dataset.hzFullSrc=n.image,t.alt=n.alt,t.setAttribute("aria-label",`Open fullscreen image: ${n.alt}`),t.width=n.width,t.height=n.height},c=()=>{window.clearInterval(r),r=window.setInterval(()=>{a((i+1)%w.length)},7e3)};o.forEach((d,n)=>{d.addEventListener("click",()=>{a(n),c()})}),a(0),c()};p();const z=()=>{const o=navigator.userAgentData?.platform||navigator.platform||navigator.userAgent||"",t=navigator.userAgent||"",i=`${o} ${t}`.toLowerCase();return i.includes("win")?"windows":i.includes("mac")?"macos":(i.includes("linux")||i.includes("x11"),"linux")},b=()=>{const o=Array.from(document.querySelectorAll(".js-os-download-button"));if(o.length===0)return;const t=z();o.forEach(i=>{const r=i.dataset[`${t}Label`];if(r){const a=i.querySelector("[aria-hidden='true']");i.textContent="",a&&i.append(a," "),i.append(r)}})};b();const y=()=>{const o=Array.from(document.querySelectorAll(".js-hz-image-viewer"));if(o.length===0)return;const t=document.createElement("div");t.className="hz-image-viewer",t.hidden=!0,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","Fullscreen image viewer"),t.innerHTML=`
    <div class="hz-image-viewer__viewport">
      <div class="hz-image-viewer__stage">
        <img class="hz-image-viewer__image" alt="" />
      </div>
    </div>
    <div class="hz-image-viewer__controls">
      <button
        type="button"
        class="hz-image-viewer__control hz-image-viewer__size"
        aria-label="View image at actual size"
        aria-pressed="false"
      >1:1</button>
      <button
        type="button"
        class="hz-image-viewer__control hz-image-viewer__close"
        aria-label="Close fullscreen image viewer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12"></path>
          <path d="M18 6L6 18"></path>
        </svg>
      </button>
    </div>
  `,document.body.append(t);const i=t.querySelector(".hz-image-viewer__viewport"),r=t.querySelector(".hz-image-viewer__image"),a=t.querySelector(".hz-image-viewer__size"),c=t.querySelector(".hz-image-viewer__close"),d=t.querySelector(".hz-image-viewer__controls");if(!i||!r||!a||!c||!d){t.remove();return}let n=null;const u=()=>{t.classList.contains("is-actual-size")&&(i.scrollLeft=Math.max(0,(i.scrollWidth-i.clientWidth)/2),i.scrollTop=Math.max(0,(i.scrollHeight-i.clientHeight)/2))},m=e=>{t.classList.toggle("is-actual-size",e),a.setAttribute("aria-pressed",String(e)),a.textContent=e?"Fit":"1:1",a.setAttribute("aria-label",e?"Fit image to screen":"View image at actual size"),window.requestAnimationFrame(()=>{e?u():i.scrollTo(0,0)})},l=()=>{t.hidden||(t.hidden=!0,document.documentElement.classList.remove("hz-image-viewer-open"),r.removeAttribute("src"),r.alt="",m(!1),n instanceof HTMLElement&&n.focus())},g=e=>{const s=e.dataset.hzFullSrc||e.src;s&&(n=e,r.src=s,r.alt=e.alt||"Hazor Studio image preview",m(!1),t.hidden=!1,document.documentElement.classList.add("hz-image-viewer-open"),c.focus())};o.forEach(e=>{const s=e.alt||"Hazor Studio image preview";e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-label",`Open fullscreen image: ${s}`),e.addEventListener("click",()=>g(e)),e.addEventListener("keydown",h=>{h.key!=="Enter"&&h.key!==" "||(h.preventDefault(),g(e))})}),a.addEventListener("click",()=>{m(!t.classList.contains("is-actual-size"))}),c.addEventListener("click",l),r.addEventListener("load",u),r.addEventListener("dragstart",e=>e.preventDefault()),t.addEventListener("click",e=>{const s=e.target;s instanceof Element&&!s.closest(".hz-image-viewer__image")&&!s.closest(".hz-image-viewer__controls")&&l()}),document.addEventListener("keydown",e=>{if(t.hidden)return;if(e.key==="Escape"){e.preventDefault(),l();return}if(e.key!=="Tab")return;const s=[a,c],h=s.indexOf(document.activeElement),v=e.shiftKey?-1:1,f=h===-1?0:(h+v+s.length)%s.length;e.preventDefault(),s[f].focus()})};y();})();
