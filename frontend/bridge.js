(() => {
  "use strict";
  const invoke = window.__TAURI__.core.invoke;
  const listeners = {focus:new Set(), change:new Set()};
  const on = (event, fn) => {
    listeners[event].add(fn);
    return () => listeners[event].delete(fn);
  };
  let pending = 0;
  const command = async (method, input=null) => {
    pending++;
    try { return await invoke("shiftfold",{method,input}); }
    catch (message) {throw new Error(String(message));}
    finally {pending--;}
  };
  const api = {
    stateChanged:fn=>on("change",fn), focusProfile:fn=>on("focus",fn),
    setPage:settings=>invoke("page_title",{settings}).catch(()=>{}),
    setTheme:theme=>invoke("theme",{theme}).catch(()=>{})
  };
  for(const name of ["getState","beginLoginCapture","startLoginCapture","openLoginCapture",
    "waitLoginCapture","cancelLoginCapture","createProfile","syncCurrentProfile","switchProfile",
    "backupProfile","deleteProfile","renameProfile","refreshUsage","refreshAllQuotas","updateSettings",
    "exportProfiles","previewImport","confirmImport","openProfileFolder",
    "openLogDirectory","browseExecutable","checkForUpdates","needsPassphrase","unlock"]){
    api[name]=input=>command(name,input);
  }
  window.profileSwitcher=Object.freeze(api);
  window.shiftfoldEvent=(type,input)=>listeners[type].forEach(fn=>fn(input));
  window.shiftfoldPark=async()=>{
    // Preserve unfinished login, export, edit and selection state in a hidden window.
    const busy=()=>pending>0||!!document.querySelector(".modal-overlay,.icon-picker,.card-rename-field,.busy,.bulk-selected");
    await new Promise(r=>setTimeout(r,750));
    const scroller=document.querySelector(".main-panel");
    await invoke("park",{keep:busy(),view:{...window.shiftfoldView,scroll:scroller?.scrollTop||0}});
  };
  async function start(){
    if(await api.needsPassphrase()) {
      await new Promise(resolve=>{
        const root=document.getElementById("root");
        root.innerHTML='<div class="modal-overlay"><form class="modal-card"><h3>Unlock Shiftfold</h3><p>Windows protection is unavailable for this vault. Enter your passphrase, or choose one on first use. Keep it safe for future launches.</p><label class="modal-field">Passphrase<input type="password" required autocomplete="off"></label><p role="alert"></p><div class="modal-actions"><button>Unlock</button></div></form></div>';
        const field=root.querySelector("input"), button=root.querySelector("button");
        field.focus();
        root.querySelector("form").onsubmit=async event=>{
          event.preventDefault();
          button.disabled=true;
          try {
            await api.unlock({passphrase:field.value});
            field.value="";
            const overlay=root.querySelector(".modal-overlay");
            overlay.classList.add("popup-exit");
            await Promise.allSettled(overlay.getAnimations({subtree:true}).map(a=>a.finished));
            root.replaceChildren();
            resolve();
          } catch(error) {
            root.querySelector("[role=alert]").textContent=error.message;
            field.value="";
            button.disabled=false;
            field.focus();
          }
        };
      });
    }
    window.shiftfoldView=await invoke("view");
    const script=document.createElement("script");
    script.type="module";
    script.src="./assets/index-BkPw9fzD.js";
    document.head.appendChild(script);
    const check=()=>{
      if (!document.querySelector(".panel"))return setTimeout(check,60);
      const scroller=document.querySelector(".main-panel");
      if(scroller)scroller.scrollTop=window.shiftfoldView.scroll||0;
      invoke("mounted",{cards:document.querySelectorAll(".account-card").length});
    };
    check();
  }
  window.addEventListener("DOMContentLoaded",()=>start().catch(()=>{
    document.getElementById("root").textContent="Shiftfold could not start. Quit from the tray and open it again.";
  }),{once:true});
})();
