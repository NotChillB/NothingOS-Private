const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const views=["home","apps","privacy","device","focus"];
function showView(name){views.forEach(v=>{const el=$("#view-"+v);if(el)el.classList.toggle("active",v===name)});$$(".nav-item").forEach(b=>b.classList.toggle("selected",b.dataset.view===name));window.scrollTo({top:0,behavior:"smooth"});}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
function tick(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",hour12:false});$("#dayLabel").textContent=d.toLocaleDateString([], {weekday:"long"}).toUpperCase();$("#dateLabel").textContent=d.toLocaleDateString([], {month:"short",day:"2-digit",year:"numeric"}).toUpperCase();}
tick();setInterval(tick,15000);
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("ng-theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("ng-theme")==="light")document.body.classList.add("light");

const apps=[
["Phone","Calls and voicemail","✳","tel:","communicationApps"],
["Messages","SMS and iMessage","▤","sms:","communicationApps"],
["Mail","Email","✉","mailto:","communicationApps"],
["FaceTime","Video and audio calls","◉","facetime:","communicationApps"],
["Camera","Capture photos and video","▣","camera:","utilityApps"],
["Photos","Photo library","▧","photos-redirect:","utilityApps"],
["Maps","Navigation","⌖","https://maps.apple.com/","utilityApps"],
["Settings","iOS system settings","⚙","App-prefs:","utilityApps"],
["Music","Music library","♫","music:","utilityApps"],
["Safari / Search","Web access","⌕","https://www.google.com/","webApps"],
["Apple Support","Device support","＋","https://support.apple.com/iphone","webApps"],
["Privacy Guide","Apple privacy information","◈","https://www.apple.com/privacy/","webApps"]
];
function renderApps(filter=""){["communicationApps","utilityApps","webApps"].forEach(id=>$("#"+id).innerHTML="");apps.filter(a=>a[0].toLowerCase().includes(filter)||a[1].toLowerCase().includes(filter)).forEach(a=>{const row=document.createElement("a");row.className="app-row";row.href=a[3];row.innerHTML=`<span class="row-icon">${a[2]}</span><span><strong>${a[0]}</strong><small>${a[1]}</small></span><em>↗</em>`;if(a[3].startsWith("http")){row.target="_blank";row.rel="noopener"}$("#"+a[4]).append(row)})}
renderApps();$("#appSearch").addEventListener("input",e=>renderApps(e.target.value.trim().toLowerCase()));

const privacyItems=[
["App Tracking Transparency","Settings → Privacy & Security → Tracking. Turn off Allow Apps to Request to Track if you prefer."],
["Location Services","Review each app. Prefer Never or While Using unless background location is genuinely needed."],
["Microphone and Camera","Remove access from apps that have no clear reason to use these sensors."],
["Photos access","Prefer Selected Photos instead of full-library access where supported."],
["Contacts and Calendars","Review which apps can read your contacts and calendar."],
["Apple Analytics","Settings → Privacy & Security → Analytics & Improvements. Disable sharing you don't want."],
["Personalized Ads","Review Apple's advertising personalization setting and disable it if desired."],
["Background App Refresh","Turn it off for apps that do not need to refresh in the background."],
["Safari privacy","Review cross-site tracking prevention, privacy settings, extensions, and search preferences."],
["iCloud protection","Review what syncs to iCloud and consider Advanced Data Protection if it fits your recovery needs."]
];
const savedChecks=JSON.parse(localStorage.getItem("ng-privacy-checks")||"{}");
function renderPrivacy(){const root=$("#privacyChecklist");root.innerHTML="";privacyItems.forEach((item,i)=>{const label=document.createElement("label");label.className="check-item";label.innerHTML=`<input type="checkbox" data-check="${i}" ${savedChecks[i]?"checked":""}><span class="check-copy"><strong>${item[0]}</strong><small>${item[1]}</small></span>`;root.append(label)});$$("[data-check]").forEach(c=>c.addEventListener("change",()=>{savedChecks[c.dataset.check]=c.checked;localStorage.setItem("ng-privacy-checks",JSON.stringify(savedChecks));updateProgress()}));updateProgress()}
function updateProgress(){const count=privacyItems.filter((_,i)=>savedChecks[i]).length,pct=Math.round(count/privacyItems.length*100);$("#privacyCount").textContent=count;$("#progressPercent").textContent=pct+"%";$("#progressBar").style.width=pct+"%";$("#progressRing").style.background=`conic-gradient(var(--accent) ${pct*3.6}deg, var(--line) 0deg)`;$("#progressRing").style.border="0";$("#progressRing").style.position="relative";$("#progressRing").style.boxShadow="inset 0 0 0 5px var(--surface)"}
renderPrivacy();

const deviceFields=["batteryInput","storageInput","notesInput"];
const deviceSaved=JSON.parse(localStorage.getItem("ng-device-record")||"{}");
deviceFields.forEach(id=>{if(deviceSaved[id])$("#"+id).value=deviceSaved[id]});
$("#saveDevice").addEventListener("click",()=>{const data={};deviceFields.forEach(id=>data[id]=$("#"+id).value);data.savedAt=new Date().toISOString();localStorage.setItem("ng-device-record",JSON.stringify(data));$("#savedMessage").textContent="RECORD SAVED ON THIS DEVICE · "+new Date().toLocaleString()});

if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
