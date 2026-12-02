(()=>{"use strict";
const ua=navigator.userAgent;
const ios=/iPad|iPhone|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const android=/Android/i.test(ua);
if(!ios&&!android)return;
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const key="yn-app-installed-v1";
const installed=()=>{try{return localStorage.getItem(key)==="1"}catch{return false}};
const remember=()=>{try{localStorage.setItem(key,"1")}catch{}};
if(standalone()){remember();return}
let promptEvent=null, panel=null, dismissed=false;
function close(){panel?.remove();panel=null}
function show(){if(standalone()||installed()||dismissed||panel||!document.body)return;
panel=document.createElement("div");panel.setAttribute("role","dialog");panel.setAttribute("aria-label","홈 화면 추가");
panel.style.cssText="position:fixed;bottom:calc(16px + env(safe-area-inset-bottom, 0px));left:12px;right:12px;max-width:420px;margin:auto;z-index:2147483000;background:white;color:#172033;border:1px solid #cbd5e1;border-radius:18px;padding:16px;box-shadow:0 8px 36px #0004;font:14px/1.5 sans-serif";
panel.innerHTML='<div style="display:flex;align-items:center;gap:12px"><img src="./nami-icon.png" alt="" width="56" height="56" style="border-radius:12px"><div><strong style="font-size:17px">영남고진로진학</strong><div>홈 화면에 추가하고 편리하게 이용하세요.</div></div></div><p data-guide style="margin:10px 0"></p><div style="display:flex;gap:8px"><button type="button" data-add style="flex:1;background:#094b83;color:white;padding:12px;border:0;border-radius:10px;font-weight:bold">홈 화면에 추가</button><button type="button" data-close style="padding:12px;background:#eef2f7;border:0;border-radius:10px">나중에</button></div>';
panel.querySelector("[data-close]").onclick=()=>{dismissed=true;close()};
panel.querySelector("[data-add]").onclick=async()=>{if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();const result=await p.userChoice;if(result.outcome==="accepted"){remember();close();return}}catch{}}
if(panel)panel.querySelector("[data-guide]").textContent=ios?"Safari에서 공유 버튼(□↑) → 홈 화면에 추가 → 추가를 누르세요.":"Chrome 메뉴(⋮) → 앱 설치 또는 홈 화면에 추가를 선택하세요. 메뉴가 없다면 Chrome에서 이 링크를 열어 주세요."};
document.body.append(panel)}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;show()});
window.addEventListener("appinstalled",()=>{remember();close()});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(show,1200),{once:true});else setTimeout(show,1200);
})();