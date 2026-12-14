const SUPABASE_CONFIG={url:"https://nhzyljvshareikjkmyfp.supabase.co",key:"sb_publishable_I_7TanQ9ycJZ_JD989ZTdg_jQeto4tz"};
const sb=supabase.createClient(SUPABASE_CONFIG.url,SUPABASE_CONFIG.key);
let session=null, folders=[], notes=[], boards=[], reports=[], selectedFolder="all", authMode="signup";
const $=id=>document.getElementById(id);
const toast=(m)=>{const t=$("toast");t.textContent=m;t.style.display="block";clearTimeout(window.tt);window.tt=setTimeout(()=>t.style.display="none",2600)};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));

document.querySelector(".menu-toggle").onclick=()=>$("navMenu").classList.toggle("nav-open");
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>showView(b.dataset.view));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>showView(b.dataset.go));
function showView(v){document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.view===v));document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+v));if(v==="workspace")renderWorkspace();if(v==="whiteboard")populateFolderSelects();}

$("authBtn").onclick=()=>{if(session)logout();else{$("authPanel").classList.toggle("hidden");}};
$("authSwitch").onclick=()=>{authMode=authMode==="signup"?"login":"signup";$("authTitle").textContent=authMode==="signup"?"Create account":"Log in";$("authSubmit").textContent=authMode==="signup"?"Create account":"Log in";$("authSwitch").textContent=authMode==="signup"?"Already have an account?":"Need an account?";};
$("authSubmit").onclick=async()=>{const email=$("authEmail").value.trim(),password=$("authPassword").value,display=$("displayName").value.trim();$("authMessage").textContent="Working...";let r;if(authMode==="signup")r=await sb.auth.signUp({email,password,options:{data:{display_name:display||email.split("@")[0]}}});else r=await sb.auth.signInWithPassword({email,password});if(r.error){$("authMessage").textContent=r.error.message;return} $("authMessage").textContent=authMode==="signup"?"Account created. Check your email if confirmation is enabled.":"Logged in.";};
async function logout(){await sb.auth.signOut();}

sb.auth.onAuthStateChange((_e,s)=>{setTimeout(()=>handleSession(s),0)});
async function handleSession(s){session=s;if(s){$("authPanel").classList.add("hidden");$("app").classList.remove("hidden");$("userLabel").textContent=s.user.email;$("authBtn").textContent="Log out";await loadAll();}else{$("app").classList.add("hidden");$("userLabel").textContent="Not signed in";$("authBtn").textContent="Log in";}}
async function loadAll(){const uid=session.user.id;const [f,n,b,r]=await Promise.all([
 sb.from("folders").select("*").eq("user_id",uid).order("name"),
 sb.from("notes").select("*").eq("user_id",uid).order("updated_at",{ascending:false}),
 sb.from("whiteboards").select("*").eq("user_id",uid).order("updated_at",{ascending:false}),
 sb.from("scouting_reports").select("*").eq("user_id",uid).order("created_at",{ascending:false})
]);for(const x of [f,n,b,r])if(x.error){console.error(x.error);toast(x.error.message)}folders=f.data||[];notes=n.data||[];boards=b.data||[];reports=r.data||[];renderCounts();renderFolders();renderWorkspace();populateFolderSelects();}

function renderCounts(){$("folderCount").textContent=folders.length;$("noteCount").textContent=notes.length;$("boardCount").textContent=boards.length;$("reportCount").textContent=reports.length;$("allCount").textContent=notes.length+boards.length+reports.length;$("rootCount").textContent=[...notes,...boards,...reports].filter(x=>!x.folder_id).length}
function renderFolders(){const list=$("folderList");list.innerHTML=folders.map(f=>`<button class="folder-link ${selectedFolder===f.id?"active":""}" data-folder="${f.id}">📁 ${esc(f.name)} <span>${countFolder(f.id)}</span></button>`).join("");list.querySelectorAll("button").forEach(b=>b.onclick=()=>{selectedFolder=b.dataset.folder;renderFolders();renderWorkspace()});document.querySelectorAll(".folder-link[data-folder]").forEach(b=>b.onclick=()=>{selectedFolder=b.dataset.folder;renderFolders();renderWorkspace()});}
function countFolder(id){return [...notes,...boards,...reports].filter(x=>x.folder_id===id).length}
function populateFolderSelects(){const opts='<option value="">Unfiled</option>'+folders.map(f=>`<option value="${f.id}">${esc(f.name)}</option>`).join("");["boardFolder","reportFolder"].forEach(id=>$(id).innerHTML=opts);}

$("newFolder").onclick=$("quickFolder").onclick=()=>openFolderModal();
function openFolderModal(){ $("modalTitle").textContent="New Folder";$("modalInput").value="";$("modal").classList.remove("hidden");}
$("closeModal").onclick=$("modalCancel").onclick=()=>$("modal").classList.add("hidden");
$("modalSave").onclick=async()=>{const name=$("modalInput").value.trim();if(!name)return toast("Enter a folder name.");const {error}=await sb.from("folders").insert({user_id:session.user.id,name});if(error)return toast(error.message);$("modal").classList.add("hidden");await loadAll();toast("Folder created.");};

function itemData(){let arr=[];if(selectedFolder==="all")arr=[...notes.map(x=>({...x,_type:"notes"})),...boards.map(x=>({...x,_type:"whiteboards"})),...reports.map(x=>({...x,_type:"reports"}))];else if(selectedFolder==="root")arr=[...notes,...boards,...reports].filter(x=>!x.folder_id).map(x=>({...x,_type:x.content?"notes":x.strokes?"whiteboards":"reports"}));else arr=[...notes,...boards,...reports].filter(x=>x.folder_id===selectedFolder).map(x=>({...x,_type:x.content?"notes":x.strokes?"whiteboards":"reports"}));const q=$("workspaceSearch").value.toLowerCase(),type=$("workspaceType").value;return arr.filter(x=>(type==="all"||x._type===type)&&(!q||JSON.stringify(x).toLowerCase().includes(q)))}
function renderWorkspace(){if(!session)return;renderCounts();const box=$("workspaceItems");const arr=itemData();box.innerHTML=arr.length?arr.map(itemCard).join(""):`<div class="panel"><h3>Nothing here yet.</h3><p>Create a note, whiteboard, or scouting report and save it to this workspace.</p></div>`;box.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteItem(b.dataset.delete,b.dataset.id));box.querySelectorAll("[data-move]").forEach(b=>b.onclick=()=>moveItem(b.dataset.move,b.dataset.id));box.querySelectorAll("[data-rename]").forEach(b=>b.onclick=()=>renameItem(b.dataset.rename,b.dataset.id));}
function itemCard(x){const icons={notes:"📝",whiteboards:"🎯",reports:"📊"},names={notes:"Note",whiteboards:"Whiteboard",reports:"Scouting Report"};const title=x.title||x.name||"Untitled";const preview=x.content||x.body||((x.strokes||[]).length+" saved drawing strokes");return `<article class="item-card"><div class="item-icon">${icons[x._type]}</div><h3>${esc(title)}</h3><small>${names[x._type]}</small><div class="preview">${esc(String(preview).slice(0,140))}</div><div class="item-actions"><button class="btn" data-rename="${x._type}" data-id="${x.id}">Rename</button><button class="btn" data-move="${x._type}" data-id="${x.id}">Move</button><button class="btn danger" data-delete="${x._type}" data-id="${x.id}">Delete</button></div></article>`}
$("workspaceSearch").oninput=renderWorkspace;$("workspaceType").onchange=renderWorkspace;

async function deleteItem(type,id){if(!confirm("Delete this item permanently?"))return;const table=type==="notes"?"notes":type==="whiteboards"?"whiteboards":"scouting_reports";const {error}=await sb.from(table).delete().eq("id",id).eq("user_id",session.user.id);if(error)return toast(error.message);await loadAll();toast("Deleted.");}
async function renameItem(type,id){const item=[...notes,...boards,...reports].find(x=>x.id===id);const name=prompt("New name:",item?.title||"");if(!name)return;const table=type==="notes"?"notes":type==="whiteboards"?"whiteboards":"scouting_reports";const {error}=await sb.from(table).update({title:name.trim(),updated_at:new Date().toISOString()}).eq("id",id).eq("user_id",session.user.id);if(error)return toast(error.message);await loadAll();toast("Renamed.");}
async function moveItem(type,id){const names=["Unfiled",...folders.map(f=>f.name)],choice=prompt("Move to folder:\n0 = Unfiled\n"+folders.map((f,i)=>`${i+1} = ${f.name}`).join("\n"));if(choice===null)return;const n=parseInt(choice,10);if(Number.isNaN(n)||n<0||n>folders.length)return toast("Invalid folder number.");const folder_id=n===0?null:folders[n-1].id;const table=type==="notes"?"notes":type==="whiteboards"?"whiteboards":"scouting_reports";const {error}=await sb.from(table).update({folder_id,updated_at:new Date().toISOString()}).eq("id",id).eq("user_id",session.user.id);if(error)return toast(error.message);await loadAll();toast("Moved.");}

const canvas=$("fieldCanvas"),ctx=canvas.getContext("2d");let drawing=false,tool="draw",strokes=[],current=null;
function drawField(){ctx.fillStyle="#18251d";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle="#dfe9df";ctx.lineWidth=4;ctx.strokeRect(55,55,890,590);ctx.lineWidth=2;ctx.strokeStyle="#839087";ctx.strokeRect(110,110,780,480);ctx.beginPath();ctx.moveTo(500,110);ctx.lineTo(500,590);ctx.stroke();ctx.beginPath();ctx.arc(500,350,90,0,Math.PI*2);ctx.stroke();for(let i=0;i<3;i++){ctx.strokeRect(165+i*300,80,100,45);ctx.strokeRect(165+i*300,575,100,45)}for(let i=0;i<3;i++){ctx.strokeRect(175+i*300,280,75,70);ctx.strokeRect(750-i*300,350,75,70)}ctx.fillStyle="#fff";ctx.font="700 22px Inter";ctx.fillText("OVERRIDE",445,35);drawStrokes();}
function drawStrokes(){for(const s of strokes){ctx.beginPath();ctx.strokeStyle=s.color;ctx.lineWidth=s.size;ctx.lineCap="round";for(let i=0;i<s.points.length;i++){const p=s.points[i];i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}ctx.stroke()}}
function pos(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
canvas.addEventListener("pointerdown",e=>{drawing=true;const p=pos(e);current={color:tool==="erase"?"#18251d":$("brushColor").value,size:+$("brushSize").value,points:[p]};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener("pointermove",e=>{if(!drawing)return;current.points.push(pos(e));drawField();drawStrokes();});
canvas.addEventListener("pointerup",()=>{if(drawing){drawing=false;strokes.push(current);current=null;drawField()}});
document.querySelectorAll(".tool[data-tool]").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;document.querySelectorAll(".tool[data-tool]").forEach(x=>x.classList.toggle("active",x===b))});
$("clearBoard").onclick=()=>{strokes=[];drawField()};
$("saveBoard").onclick=async()=>{if(!session)return toast("Log in first.");const title=$("boardName").value.trim()||"Override Strategy";const {error}=await sb.from("whiteboards").insert({user_id:session.user.id,title,folder_id:$("boardFolder").value||null,strokes});if(error){console.error(error);return toast("Whiteboard save failed: "+error.message)}await loadAll();toast("Whiteboard saved.");};
drawField();

$("saveReport").onclick=async()=>{if(!session)return toast("Log in first.");const title=$("reportTitle").value.trim()||`Team ${$("reportTeam").value||"Unknown"} Report`;const body=`Team: ${$("reportTeam").value}\nMatch/Event: ${$("reportMatch").value}\n\n${$("reportBody").value}`;const {error}=await sb.from("scouting_reports").insert({user_id:session.user.id,title,body,folder_id:$("reportFolder").value||null});if(error)return toast(error.message);$("reportBody").value="";await loadAll();toast("Report saved.");};

const demoTeams=[["7046U","Orbital 7046U","Collierville, TN"],["123A","Example A","Memphis, TN"],["456B","Example B","Nashville, TN"],["789C","Example C","Knoxville, TN"]];
const demoEvents=[["Override Kickoff","Tennessee","2026"],["Regional Championship","Tennessee","2027"],["State Championship","Tennessee","2027"]];
function renderTeams(){const q=$("teamSearch").value.toLowerCase();$("teamList").innerHTML=demoTeams.filter(x=>x.join(" ").toLowerCase().includes(q)).map(x=>`<div class="team-card"><h3>${x[0]}</h3><p>${x[1]}</p><p>${x[2]}</p></div>`).join("")}
function renderEvents(){const q=$("eventSearch").value.toLowerCase();$("eventList").innerHTML=demoEvents.filter(x=>x.join(" ").toLowerCase().includes(q)).map(x=>`<div class="event-card"><h3>${x[0]}</h3><p>${x[1]} • ${x[2]}</p></div>`).join("")}
$("teamSearch").oninput=renderTeams;$("eventSearch").oninput=renderEvents;renderTeams();renderEvents();

sb.auth.getSession().then(({data})=>handleSession(data.session));
