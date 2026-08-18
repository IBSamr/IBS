
const DEFAULT_PROJECT = {
  version: 2,
  project: {
    id: "ERP-DESIGN-001",
    name: "Enterprise Management System",
    description: "Business-to-technical design studio for the ERP program",
    owner: "Architecture Team"
  },
  modules: [
    {id:"PERSONNEL", name:"Personnel", icon:"👥", color:"blue", description:"Personnel policies, qualifications, employment history and HR operations."},
    {id:"EMPLOYEE", name:"Employee", icon:"🧑", color:"blue", description:"Employee master profile, employment data, documents, status and lifecycle."},
    {id:"CLIENT", name:"Client", icon:"🏢", color:"green", description:"Client master data, contracts, contacts, services and client lifecycle."},
    {id:"MEDICAL", name:"Medical", icon:"♥", color:"green", description:"Medical records, examinations, leaves, insurance and health workflows."},
    {id:"OPERATION", name:"Operation", icon:"⚙", color:"orange", description:"Operations, assignments, tasks, schedules and service delivery."},
    {id:"PAYROLL", name:"Payroll", icon:"$", color:"green", description:"Payroll periods, salaries, allowances, deductions and payslips."},
    {id:"FINANCE", name:"Finance", icon:"$", color:"orange", description:"Accounts, transactions, payments, invoices and expenses."},
    {id:"LEGAL", name:"Legal", icon:"⚖", color:"red", description:"Contracts, legal cases, documents and compliance."},
    {id:"TRANSFER", name:"Transfer", icon:"⇄", color:"blue", description:"Transfer requests, approvals, movement and history."},
    {id:"COST", name:"Cost", icon:"▣", color:"purple", description:"Cost centers, cost items, allocation and reporting."},
    {id:"GENERAL", name:"General", icon:"▤", color:"cyan", description:"Company settings, master data, holidays and announcements."},
    {id:"USER", name:"User & Access", icon:"🔐", color:"purple", description:"Users, roles, privileges, permissions, navigation, authentication and access control."},
    {id:"TICKETING", name:"Ticketing", icon:"🎫", color:"orange", description:"Tickets, assignments, priorities, comments, SLAs, escalation and resolution."},
    {id:"ARCHIVE", name:"Archive", icon:"🗄", color:"cyan", description:"Archived documents, records, retention, retrieval and audit history."}
  ],
  requirements: [
    {id:"PER-EMP-001", moduleId:"PERSONNEL", title:"Create employee", actor:"HR Officer", priority:"High", status:"Approved", description:"Authorized HR users can create an employee record.", rule:"Employee number must be unique.", acceptance:"Employee is created only when required fields and references are valid."},
    {id:"PER-EMP-002", moduleId:"PERSONNEL", title:"Update employee", actor:"HR Officer", priority:"High", status:"Draft", description:"Authorized HR users can update employee master information.", rule:"Only active employees may be updated.", acceptance:"Changes are audited."}
  ],
  screens: [
    {id:"SCR-PER-001", moduleId:"PERSONNEL", name:"Employee List", type:"List", status:"Draft", description:"Search, filter and open employee records.", components:[
      {id:"c1",type:"search",label:"Search Employee",dataType:"string",required:false},
      {id:"c2",type:"table",label:"Employees",dataType:"table",required:false},
      {id:"c3",type:"button",label:"New Employee",dataType:"action",required:false}
    ]},
    {id:"SCR-PER-002", moduleId:"PERSONNEL", name:"Employee Form", type:"Form", status:"Draft", description:"Create and edit employee master data.", components:[
      {id:"c4",type:"input",label:"Employee Number",dataType:"string",required:true,entity:"EMPLOYEE",field:"EMPLOYEE_NO"},
      {id:"c5",type:"input",label:"First Name",dataType:"string",required:true,entity:"EMPLOYEE",field:"FIRST_NAME"},
      {id:"c6",type:"input",label:"Last Name",dataType:"string",required:true,entity:"EMPLOYEE",field:"LAST_NAME"},
      {id:"c7",type:"select",label:"Department",dataType:"number",required:true,entity:"EMPLOYEE",field:"DEPARTMENT_ID"}
    ]}
  ],
  entities: [
    {id:"EMPLOYEE", name:"EMPLOYEE", moduleId:"PERSONNEL", x:380, y:170, fields:[
      {name:"EMPLOYEE_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},
      {name:"EMPLOYEE_NO",type:"VARCHAR2(20)",pk:false,fk:false,nullable:false,unique:true},
      {name:"FIRST_NAME",type:"VARCHAR2(100)",pk:false,fk:false,nullable:false},
      {name:"LAST_NAME",type:"VARCHAR2(100)",pk:false,fk:false,nullable:false},
      {name:"EMAIL",type:"VARCHAR2(150)",pk:false,fk:false,nullable:true},
      {name:"DEPARTMENT_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:false},
      {name:"POSITION_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:false}
    ]},
    {id:"DEPARTMENT", name:"DEPARTMENT", moduleId:"GENERAL", x:60, y:70, fields:[
      {name:"DEPARTMENT_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},
      {name:"DEPARTMENT_NAME",type:"VARCHAR2(120)",pk:false,fk:false,nullable:false}
    ]},
    {id:"POSITION", name:"POSITION", moduleId:"GENERAL", x:60, y:360, fields:[
      {name:"POSITION_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},
      {name:"DEPARTMENT_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:false},
      {name:"POSITION_NAME",type:"VARCHAR2(120)",pk:false,fk:false,nullable:false}
    ]},
    {id:"CLIENT", name:"CLIENT", moduleId:"GENERAL", x:690, y:170, fields:[
      {name:"CLIENT_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},
      {name:"CLIENT_CODE",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false,unique:true},
      {name:"CLIENT_NAME",type:"VARCHAR2(200)",pk:false,fk:false,nullable:false},
      {name:"EMAIL",type:"VARCHAR2(150)",pk:false,fk:false,nullable:true}
    ]}
  ],
  relations: [
    {id:"REL-001",from:"DEPARTMENT",to:"EMPLOYEE",fromField:"DEPARTMENT_ID",toField:"DEPARTMENT_ID",cardinality:"1:N"},
    {id:"REL-002",from:"POSITION",to:"EMPLOYEE",fromField:"POSITION_ID",toField:"POSITION_ID",cardinality:"1:N"}
  ],
  apis: [
    {id:"API-PER-001",moduleId:"PERSONNEL",method:"POST",path:"/api/personnel/employees",name:"Create Employee",permission:"EMPLOYEE.CREATE",status:"Draft",description:"Create an employee after validation and authorization.",inputs:"employeeNo, firstName, lastName, email, departmentId, positionId",rules:"EmployeeNo required and unique; Department active; Position active",logic:"Authenticate → authorize → validate → verify references → insert → audit → return 201."},
    {id:"API-PER-002",moduleId:"PERSONNEL",method:"GET",path:"/api/personnel/employees",name:"List Employees",permission:"EMPLOYEE.VIEW",status:"Draft",description:"Search and paginate employees.",inputs:"q, departmentId, page, pageSize",rules:"User can only access permitted employee scope.",logic:"Authenticate → authorize → query filters → paginate → return 200."}
  ],
  timeline: [],
  logic: [
    {id:"LOGIC-PER-001",moduleId:"PERSONNEL",name:"Create Employee Workflow",trigger:"POST /api/personnel/employees",steps:["Authenticate user","Check EMPLOYEE.CREATE permission","Validate request","Check employee number uniqueness","Check department and position","Insert EMPLOYEE","Write audit log","Return 201 Created"]}
  ],
  settings: {autosave:true, gridSize:24, showHints:true}
};

let project = null;
let saveTimer = null;
let lastSavedAt = null;
let projectFileHandle = null;
let projectFilePathLabel = "Browser storage (local)";

function clone(v){ return JSON.parse(JSON.stringify(v)); }
function isoDate(value){
  const d=value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if(Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0,10);
}
function addDays(value,days){
  const d=value instanceof Date ? new Date(value.getTime()) : new Date(String(value)+'T00:00:00');
  d.setDate(d.getDate()+Number(days||0));
  return d;
}
function fmtDate(value){
  if(!value) return '—';
  const d=new Date(String(value).length===10 ? String(value)+'T00:00:00' : value);
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});
}
function businessDays(start,end){
  const s=new Date(String(start)+'T00:00:00'), e=new Date(String(end)+'T00:00:00');
  if(Number.isNaN(s.getTime())||Number.isNaN(e.getTime())||e<s) return 0;
  let n=0;
  for(let d=new Date(s); d<=e; d.setDate(d.getDate()+1)){ const day=d.getDay(); if(day!==0&&day!==6)n++; }
  return n;
}
function timelineWeeks(tasks){
  const valid=(tasks||[]).flatMap(t=>[t.start,t.end]).filter(Boolean).map(v=>new Date(String(v)+'T00:00:00')).filter(d=>!Number.isNaN(d.getTime()));
  if(!valid.length) return [new Date()];
  const min=new Date(Math.min(...valid.map(d=>d.getTime())));
  const max=new Date(Math.max(...valid.map(d=>d.getTime())));
  min.setDate(min.getDate()-((min.getDay()+6)%7));
  max.setDate(max.getDate()+((7-max.getDay())%7));
  const out=[];
  for(let d=new Date(min); d<=max; d.setDate(d.getDate()+7)) out.push(new Date(d));
  return out;
}



// ---------------------------------------------------------------------------
// GitHub Pages shared persistence (no database, no server)
// ---------------------------------------------------------------------------
const GITHUB_API = "https://api.github.com";
const GITHUB_CONFIG_KEY = "ibsDesignStudio.githubConfig";
let githubConfig = null;
let githubFileSha = null;
let githubSaving = false;
let githubSaveQueue = Promise.resolve();
let githubHydrating = true;
let githubConflict = false;
let githubLastBackupAt = 0;
let githubStatus = "Not connected";

function githubDefaultConfig(){
  const host=location.hostname||"";
  const parts=(location.pathname||"").split("/").filter(Boolean);
  let owner="", repo="";
  if(host.endsWith(".github.io")){
    owner=host.split(".")[0];
    repo=parts[0] || (owner ? owner+".github.io" : "");
  }
  return {owner,repo,branch:"main",path:"data/project.json",token:"",rememberToken:false};
}
function loadGitHubConfig(){
  try{
    const raw=sessionStorage.getItem(GITHUB_CONFIG_KEY);
    if(raw) githubConfig={...githubDefaultConfig(),...JSON.parse(raw)};
    else githubConfig=githubDefaultConfig();
  }catch(e){ githubConfig=githubDefaultConfig(); }
  try{ githubConfig.token=sessionStorage.getItem(GITHUB_CONFIG_KEY+".token")||""; }catch(e){}
  if(!githubConfig.token && githubConfig.rememberToken){
    try{ githubConfig.token=localStorage.getItem(GITHUB_CONFIG_KEY+".token")||""; }catch(e){}
  }
  return githubConfig;
}
function saveGitHubConfig(cfg){
  githubConfig={...githubDefaultConfig(),...cfg};
  const token=githubConfig.token||"";
  try{
    const safe={...githubConfig}; delete safe.token;
    sessionStorage.setItem(GITHUB_CONFIG_KEY,JSON.stringify(safe));
    sessionStorage.setItem(GITHUB_CONFIG_KEY+".token",token);
    if(githubConfig.rememberToken) localStorage.setItem(GITHUB_CONFIG_KEY+".token",token);
    else localStorage.removeItem(GITHUB_CONFIG_KEY+".token");
  }catch(e){ console.warn("Could not store GitHub settings",e); }
  githubStatus=githubConfig.owner&&githubConfig.repo?"Configured":"Not configured";
}
function githubHeaders(auth=true){
  const h={"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"};
  if(auth && githubConfig?.token) h.Authorization="Bearer "+githubConfig.token;
  return h;
}
function githubReady(requireToken=false,notify=true){
  if(!githubConfig) loadGitHubConfig();
  if(!githubConfig.owner||!githubConfig.repo||!githubConfig.branch||!githubConfig.path){
    if(notify&&window.showToast)showToast("Configure GitHub storage in Settings first");
    return false;
  }
  if(requireToken && !githubConfig.token){
    if(notify&&window.showToast)showToast("A GitHub token with Contents write access is required to save");
    return false;
  }
  return true;
}
function githubFileUrl(path=githubConfig.path,ref=githubConfig.branch){
  return `${GITHUB_API}/repos/${encodeURIComponent(githubConfig.owner)}/${encodeURIComponent(githubConfig.repo)}/contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${encodeURIComponent(ref)}`;
}
function githubDecodeBase64(b64){
  const bin=atob(String(b64).replace(/\n/g,""));
  const bytes=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return new TextDecoder("utf-8").decode(bytes);
}
function githubEncodeUtf8(text){
  const bytes=new TextEncoder().encode(text); let bin=""; const chunk=0x8000;
  for(let i=0;i<bytes.length;i+=chunk)bin+=String.fromCharCode(...bytes.subarray(i,i+chunk));
  return btoa(bin);
}
async function githubFetchProject(){
  if(!githubReady(false,false)) return null;
  const r=await fetch(githubFileUrl(),{headers:githubHeaders(!!githubConfig.token),cache:"no-store"});
  if(r.status===404)return null;
  if(!r.ok){ const t=await r.text(); throw new Error(`GitHub read failed (${r.status}): ${t.slice(0,220)}`); }
  const data=await r.json();
  if(!data.content)throw new Error("GitHub project file has no content");
  const text=githubDecodeBase64(data.content);
  return {data:JSON.parse(text),sha:data.sha,htmlUrl:data.html_url||""};
}
async function loadGitHubProject(show=true){
  loadGitHubConfig();
  if(!githubReady(false,false)) return false;
  try{
    const remote=await githubFetchProject();
    if(!remote){ githubStatus="File not found"; if(show&&window.showToast)showToast("GitHub project.json was not found; connect or create it from Settings"); return false; }
    project=remote.data; githubFileSha=remote.sha; githubConflict=false; githubStatus="Connected";
    normalizeProject();
    if(show&&window.showToast)showToast("Shared project loaded from GitHub");
    return true;
  }catch(e){
    console.error(e); githubStatus="Read error";
    if(show&&window.showToast)showToast("Could not load the shared GitHub project");
    return false;
  }
}
function githubBackupDue(){ return !githubLastBackupAt || (Date.now()-githubLastBackupAt)>10*60*1000; }
function githubBackupPath(){
  const d=new Date(); const pad=n=>String(n).padStart(2,"0");
  return `data/backups/project-${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}-${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}.json`;
}
async function githubPutFile(path,content,message,sha=null){
  const url=`${GITHUB_API}/repos/${encodeURIComponent(githubConfig.owner)}/${encodeURIComponent(githubConfig.repo)}/contents/${path.split("/").map(encodeURIComponent).join("/")}`;
  const body={message,content:githubEncodeUtf8(content),branch:githubConfig.branch};
  if(sha)body.sha=sha;
  const r=await fetch(url,{method:"PUT",headers:{...githubHeaders(true),"Content-Type":"application/json"},body:JSON.stringify(body)});
  const text=await r.text(); let data=null; try{data=JSON.parse(text)}catch(e){}
  if(!r.ok){const err=new Error(data?.message||`GitHub write failed (${r.status})`);err.status=r.status;err.github=data;throw err;}
  return data;
}
async function githubSaveNow(payload,show){
  if(githubHydrating || !githubReady(true) || githubConflict)return false;
  const mySha=githubFileSha;
  githubSaving=true; githubStatus="Saving…";
  try{
    // If we do not yet know the SHA, read the current file first. Never blindly overwrite.
    if(!githubFileSha){
      const remote=await githubFetchProject();
      if(!remote) throw new Error("Shared project.json does not exist yet. Create it from Settings.");
      githubFileSha=remote.sha;
    }
    if(githubBackupDue()){
      try{
        await githubPutFile(githubBackupPath(),payload,`backup: project snapshot ${new Date().toISOString()}`);
        githubLastBackupAt=Date.now();
      }catch(backupErr){ console.warn("GitHub backup failed",backupErr); }
    }
    const result=await githubPutFile(githubConfig.path,payload,`update: project ${new Date().toISOString()}`,githubFileSha);
    githubFileSha=result?.content?.sha || result?.commit?.sha || githubFileSha;
    githubStatus="Connected";
    lastSavedAt=new Date();
    if(show&&window.showToast)showToast("Project saved to GitHub");
    return true;
  }catch(e){
    if(e.status===409){
      githubConflict=true; githubStatus="Conflict";
      if(window.showToast)showToast("Save blocked: someone else changed the project. Reload before saving.");
      githubShowConflict();
    }else{
      githubStatus="Save error";
      console.error("GitHub project save failed",e);
      if(show&&window.showToast)showToast("GitHub save failed: "+(e.message||"check your token and repository settings"));
    }
    return false;
  }finally{ githubSaving=false; }
}
/* GitHub saveProject is defined above. */
function githubShowConflict(){
  if(document.getElementById("githubConflictModal"))return;
  const root=document.getElementById("modalRoot"); if(!root)return;
  root.innerHTML=`<div class="modal-backdrop" id="githubConflictModal"><div class="modal"><div class="modal-head"><h3>⚠ Shared Project Conflict</h3></div><div class="modal-body"><p><strong>This project was changed by another team member.</strong></p><p class="muted">Your current edits are still in this browser memory. The system has blocked the save so your colleague's work cannot be overwritten.</p><p class="muted small-text">Choose <strong>Reload shared project</strong> to discard your unsaved local edits and load the latest GitHub version, or <strong>Download my edits</strong> to keep a copy before reloading.</p></div><div class="modal-foot"><button class="btn secondary" data-action="github-download-local">Download my edits</button><button class="btn primary" data-action="github-reload">Reload shared project</button></div></div></div>`;
}
async function githubReload(){
  closeModal(); githubConflict=false; const ok=await loadGitHubProject(false); if(ok){render();showToast("Latest shared project loaded");}else showToast("Could not reload the shared project");
}
function githubDownloadLocal(){ exportProject(); }
async function githubConnect(cfg){
  saveGitHubConfig(cfg); githubFileSha=null; githubConflict=false;
  const ok=await loadGitHubProject(false);
  if(ok){render();showToast("GitHub storage connected");return true;}
  if(window.showToast)showToast("Could not connect to that GitHub project");
  return false;
}
function githubDisconnect(){
  githubConfig=githubDefaultConfig(); githubFileSha=null; githubConflict=false; githubStatus="Not connected";
  try{sessionStorage.removeItem(GITHUB_CONFIG_KEY);sessionStorage.removeItem(GITHUB_CONFIG_KEY+".token");localStorage.removeItem(GITHUB_CONFIG_KEY+".token");}catch(e){}
  if(window.showToast)showToast("GitHub storage disconnected"); renderSettings();
}
function githubStatusText(){
  loadGitHubConfig();
  const repo=githubConfig.owner&&githubConfig.repo?`${githubConfig.owner}/${githubConfig.repo}`:"Not configured";
  return `${repo} · ${githubStatus}${githubConfig.token?" · write enabled":" · read-only"}`;
}
function githubSetupModal(){
  loadGitHubConfig(); const c=githubConfig;
  const body=`<div class="form-grid"><div class="field"><label>GitHub owner</label><input name="ghOwner" value="${esc(c.owner||"")}" placeholder="your-github-username"></div><div class="field"><label>Repository</label><input name="ghRepo" value="${esc(c.repo||"")}" placeholder="enterprise-system-design-studio"></div><div class="field"><label>Branch</label><input name="ghBranch" value="${esc(c.branch||"main")}"></div><div class="field"><label>Project JSON path</label><input name="ghPath" value="${esc(c.path||"data/project.json")}"></div><div class="field full"><label>GitHub token</label><input name="ghToken" type="password" value="${esc(c.token||"")}" autocomplete="off" placeholder="github_pat_..."/><div class="field-hint">Use a fine-grained token with access to this repository and <strong>Contents: Read and write</strong>. Never commit this token to GitHub.</div></div><div class="field full"><label><input type="checkbox" name="ghRemember" ${c.rememberToken?"checked":""}> Remember the token on this browser</label><div class="field-hint">Unchecked = session-only token. Recommended for shared/team computers.</div></div></div>`;
  modal("GitHub Shared Storage",body,`<button class="btn secondary" data-action="close-modal">Cancel</button><button class="btn primary" data-action="github-connect-submit">Connect & Load</button>`);
  state.editing={type:"github-connect"};
}

function loadProject(){
  // Project data is intentionally NOT persisted in browser localStorage.
  // GitHub is the shared source of truth; the static JSON is only a read-only fallback.
  project = clone(DEFAULT_PROJECT);
  loadGitHubConfig();
  normalizeProject();
}

async function loadWebsiteProject(){
  try{
    const response=await fetch("./data/project.json",{cache:"no-store"});
    if(!response.ok)return false;
    const data=await response.json(); project=data; normalizeProject(); return true;
  }catch(e){console.warn("Static project JSON not loaded",e);return false;}
}

function seedDefaultScreens(){
  const screenTemplates={
    PERSONNEL:[['Employee List','List','Search, filter and open employee records.'],['Employee Form','Form','Create and edit employee master data.'],['Employee Details','Details','View employee profile, history and linked records.'],['Employee Documents','Details','Manage employee documents and attachments.']],
    MEDICAL:[['Medical Dashboard','Dashboard','Overview of medical workload and alerts.'],['Medical Record','Form','Create and update medical record information.'],['Medical Examination','Form','Record examination results and recommendations.'],['Medical Leave','Approval','Create and approve medical leave requests.']],
    OPERATION:[['Operations Dashboard','Dashboard','Operational KPIs, tasks and assignments.'],['Assignment List','List','Search and manage operational assignments.'],['Assignment Form','Form','Create or update an operational assignment.'],['Task Details','Details','Track task status, owner and history.']],
    PAYROLL:[['Payroll Dashboard','Dashboard','Payroll period status, totals and exceptions.'],['Payroll Period','Form','Open and manage a payroll period.'],['Employee Payroll','Form','Review employee earnings and deductions.'],['Payslip','Report','View and print employee payslip details.']],
    FINANCE:[['Finance Dashboard','Dashboard','Financial overview, balances and pending work.'],['Invoice List','List','Search and manage invoices.'],['Payment Form','Form','Create and authorize a payment.'],['Expense Details','Details','Review expense allocation and approval history.']],
    LEGAL:[['Legal Dashboard','Dashboard','Cases, contracts and compliance alerts.'],['Contract List','List','Search and manage legal contracts.'],['Contract Form','Form','Create and update contract information.'],['Legal Case','Details','Track legal case details and activities.']],
    TRANSFER:[['Transfer Dashboard','Dashboard','Pending, approved and completed transfers.'],['Transfer Request','Form','Create an employee/client transfer request.'],['Transfer Approval','Approval','Review and approve transfer requests.'],['Transfer History','List','Search historical transfers and movements.']],
    COST:[['Cost Dashboard','Dashboard','Cost center and allocation overview.'],['Cost Center List','List','Manage cost centers and owners.'],['Cost Allocation','Form','Allocate costs to entities and activities.'],['Cost Report','Report','Analyze costs by module, center and period.']],
    GENERAL:[['General Dashboard','Dashboard','Global master data and configuration overview.'],['Master Data','List','Manage shared reference and configuration data.'],['Holiday Calendar','List','Manage holidays and shared calendar rules.'],['Announcements','List','Manage organization-wide announcements.']],
    EMPLOYEE:[['Employee Dashboard','Dashboard','Employee lifecycle overview, alerts and pending actions.'],['Employee Profile','Form','Create and maintain the employee master profile.'],['Employee Documents','Details','Manage employee documents, contracts and attachments.'],['Employee Status','Approval','Track employee status and lifecycle transitions.']],
    CLIENT:[['Client Dashboard','Dashboard','Client portfolio, contracts, services and alerts.'],['Client List','List','Search and manage client master records.'],['Client Profile','Form','Create and maintain client information and contacts.'],['Client Contracts','Details','Manage client contracts, SLAs and service terms.']],
    USER:[['User Directory','List','Search and manage application users.'],['User Profile','Form','Create users and assign roles and account settings.'],['Roles & Privileges','Details','Define roles, privileges and permission bundles.'],['Navigation Access','Details','Configure navigation visibility and page access by role.']],
    TICKETING:[['Ticket Dashboard','Dashboard','Ticket workload, SLA status, escalations and trends.'],['Ticket List','List','Search, filter and manage tickets.'],['Ticket Details','Details','Work a ticket, assign ownership and record comments.'],['Ticket Queue','List','Manage queues, priorities, assignments and SLA exceptions.']],
    ARCHIVE:[['Archive Dashboard','Dashboard','Archived records, retention status and retrieval activity.'],['Archive Search','List','Search archived documents and records.'],['Archive Document','Details','View metadata, versions, retention and audit history.'],['Archive Rules','Form','Define retention, archival and retrieval policies.']]
  };
  const existing=new Set(project.screens.map(s=>s.moduleId+'|'+s.name));
  Object.entries(screenTemplates).forEach(([moduleId,list])=>list.forEach((x,i)=>{
    const key=moduleId+'|'+x[0]; if(existing.has(key))return;
    project.screens.push({id:'SCR-'+moduleId.slice(0,4)+'-'+String(i+1).padStart(3,'0'),moduleId,name:x[0],type:x[1],status:'Draft',description:x[2],comments:'',components:defaultComponentsForScreen(x[1],moduleId,i)});
  }));
}
function defaultComponentsForScreen(type,moduleId,i){
  if(type==='List')return [
    {id:uid('CMP'),type:'text',label:'Search',dataType:'string',required:false,placeholder:'Search...',entityField:'',apiField:'q',comments:''},
    {id:uid('CMP'),type:'select',label:'Status',dataType:'string',required:false,entityField:'',apiField:'status',comments:''},
    {id:uid('CMP'),type:'table',label:'Records',dataType:'table',required:false,entityField:'',apiField:'',comments:'List data should support pagination and filtering.'},
    {id:uid('CMP'),type:'button',label:'New',dataType:'action',required:false,entityField:'',apiField:'',comments:''}
  ];
  if(type==='Dashboard')return [
    {id:uid('CMP'),type:'heading',label:'Overview',comments:''},{id:uid('CMP'),type:'badge',label:'Status',comments:''},{id:uid('CMP'),type:'table',label:'Recent Activity',dataType:'table',comments:''},{id:uid('CMP'),type:'tabs',label:'Details',comments:''}
  ];
  if(type==='Approval')return [
    {id:uid('CMP'),type:'badge',label:'Request Status',comments:''},{id:uid('CMP'),type:'textarea',label:'Review Notes',required:true,comments:''},{id:uid('CMP'),type:'button',label:'Approve',dataType:'action',comments:''},{id:uid('CMP'),type:'button',label:'Reject',dataType:'action',comments:''}
  ];
  if(type==='Report')return [
    {id:uid('CMP'),type:'date',label:'From Date',comments:''},{id:uid('CMP'),type:'date',label:'To Date',comments:''},{id:uid('CMP'),type:'button',label:'Run Report',dataType:'action',comments:''},{id:uid('CMP'),type:'table',label:'Results',dataType:'table',comments:''}
  ];
  if(type==='Details')return [
    {id:uid('CMP'),type:'heading',label:'Information',comments:''},{id:uid('CMP'),type:'text',label:'Reference Number',required:true,comments:''},{id:uid('CMP'),type:'badge',label:'Status',comments:''},{id:uid('CMP'),type:'textarea',label:'Notes',comments:''},{id:uid('CMP'),type:'tabs',label:'History',comments:''}
  ];
  return [
    {id:uid('CMP'),type:'text',label:'Reference Number',required:true,comments:''},{id:uid('CMP'),type:'text',label:'Name',required:true,comments:''},{id:uid('CMP'),type:'select',label:'Status',required:true,comments:''},{id:uid('CMP'),type:'date',label:'Effective Date',required:true,comments:''},{id:uid('CMP'),type:'textarea',label:'Notes',comments:''},{id:uid('CMP'),type:'button',label:'Save',dataType:'action',comments:''}
  ];
}
function seedTimeline(force=false){
  if(project.timeline?.length && !force)return;
  const start=new Date(); start.setDate(start.getDate()+7); const base=new Date(start); base.setDate(base.getDate()-((base.getDay()+6)%7));
  const tasks=[]; let n=1;
  const add=(name,moduleId,layer,phase,offset,duration,status='Planned',priority='Medium',short='')=>{
    const st=addDays(base,offset),en=addDays(st,duration-1);tasks.push({id:'PLAN-'+String(n++).padStart(3,'0'),name,moduleId,layer,phase,start:isoDate(st),end:isoDate(en),status,priority,owner:'',dependencies:'',short,comments:''});
  };
  add('Architecture standards + security foundation',null,'Foundation','Foundation',0,10,'Planned','Critical','Security');
  add('Identity, roles, permissions & audit model',null,'Foundation','Foundation',10,10,'Planned','Critical','Security');
  const mods=project.modules.map(m=>m.id);
  // Two-week sprint starts allow module teams to work in parallel while keeping the plan readable.
  mods.forEach((m,i)=>{const off=20+i*10; const name=moduleById(m)?.name||m;
    add(name+' — Business requirements',m,'Requirements','Module Delivery',off,5,'Planned','High','Requirements');
    add(name+' — Screen design',m,'Screens','Module Delivery',off+5,7,'Planned','High','Screens');
    add(name+' — Oracle ERD',m,'ERD','Module Delivery',off+12,5,'Planned','High','ERD');
    add(name+' — TypeScript API & logic',m,'Backend','Module Delivery',off+17,10,'Planned','High','API');
    add(name+' — Integration / UAT',m,'UAT','Integration & UAT',off+27,5,'Planned','Medium','UAT');
  });
  const endOffset=20+mods.length*10+32;
  add('Cross-module integration testing',null,'UAT','Integration & UAT',endOffset,10,'Planned','Critical','Integration');
  add('Security review + performance testing',null,'UAT','Integration & UAT',endOffset+10,5,'Planned','Critical','Security');
  add('Oracle migration rehearsal + deployment',null,'UAT','Go-Live',endOffset+15,5,'Planned','Critical','Deploy');
  add('Production go-live + hypercare',null,'UAT','Go-Live',endOffset+20,10,'Planned','Critical','Go-Live');
  project.timeline=tasks;
}

function ensureRequiredModules(){
  const required = [
    {id:"PERSONNEL", name:"Personnel", icon:"👥", color:"blue", description:"Personnel policies, qualifications, employment history and HR operations."},
    {id:"EMPLOYEE", name:"Employee", icon:"🧑", color:"blue", description:"Employee master profile, employment data, documents, status and lifecycle."},
    {id:"CLIENT", name:"Client", icon:"🏢", color:"green", description:"Client master data, contracts, contacts, services and client lifecycle."},
    {id:"MEDICAL", name:"Medical", icon:"♥", color:"green", description:"Medical records, examinations, leaves, insurance and health workflows."},
    {id:"OPERATION", name:"Operation", icon:"⚙", color:"orange", description:"Operations, assignments, tasks, schedules and service delivery."},
    {id:"PAYROLL", name:"Payroll", icon:"$", color:"green", description:"Payroll periods, salaries, allowances, deductions and payslips."},
    {id:"FINANCE", name:"Finance", icon:"$", color:"orange", description:"Accounts, transactions, payments, invoices and expenses."},
    {id:"LEGAL", name:"Legal", icon:"⚖", color:"red", description:"Contracts, legal cases, documents and compliance."},
    {id:"TRANSFER", name:"Transfer", icon:"⇄", color:"blue", description:"Transfer requests, approvals, movement and history."},
    {id:"COST", name:"Cost", icon:"▣", color:"purple", description:"Cost centers, cost items, allocation and reporting."},
    {id:"GENERAL", name:"General", icon:"▤", color:"cyan", description:"Company settings, master data, holidays and announcements."},
    {id:"USER", name:"User & Access", icon:"🔐", color:"purple", description:"Users, roles, privileges, permissions, navigation, authentication and access control."},
    {id:"TICKETING", name:"Ticketing", icon:"🎫", color:"orange", description:"Tickets, assignments, priorities, comments, SLAs, escalation and resolution."},
    {id:"ARCHIVE", name:"Archive", icon:"🗄", color:"cyan", description:"Archived documents, records, retention, retrieval and audit history."}
  ];
  const byId = new Map((project.modules||[]).map(m=>[m.id,m]));
  required.forEach(m=>{ if(!byId.has(m.id)) project.modules.push(m); else Object.assign(byId.get(m.id),m); });
  // Keep the canonical 14-module order even for projects migrated from older versions.
  const order = required.map(m=>m.id);
  project.modules.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
}

function seedNewModuleArtifacts(){
  const addReq=(id,moduleId,title,actor,description,rule,acceptance)=>{
    if(project.requirements.some(x=>x.id===id))return;
    project.requirements.push({id,moduleId,title,actor,priority:"High",status:"Draft",description,rule,acceptance,comments:""});
  };
  addReq("EMP-001","EMPLOYEE","Maintain employee master profile","HR Officer","Create and maintain the employee record and employment information.","Employee number must be unique.","Authorized HR user can save a valid employee profile and every change is audited.");
  addReq("CLI-001","CLIENT","Maintain client master record","Client Manager","Create and maintain client details, contacts and service information.","Client code must be unique.","Authorized user can create and update a client with required contact information.");
  addReq("USR-001","USER","Manage users and privileges","System Administrator","Create users and assign roles, privileges and permissions.","Only authorized administrators can change access assignments.","User access changes are audited and effective immediately after save.");
  addReq("TKT-001","TICKETING","Create and assign tickets","Support Agent","Create tickets, assign ownership and track status through resolution.","Every open ticket must have a queue and priority.","Ticket creation produces an audit entry and an assignment event.");
  addReq("ARC-001","ARCHIVE","Archive and retrieve records","Records Officer","Archive documents and records according to retention policies.","Archived records cannot be physically deleted without elevated authorization.","Authorized users can search and retrieve retained records with a complete audit trail.");

  const addEntity=(entity)=>{ if(!project.entities.some(x=>x.id===entity.id)) project.entities.push(entity); };
  addEntity({id:"EMPLOYEE_PROFILE",name:"EMPLOYEE_PROFILE",moduleId:"EMPLOYEE",x:80,y:120,fields:[{name:"EMPLOYEE_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"EMPLOYEE_NO",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false,unique:true},{name:"FULL_NAME",type:"VARCHAR2(200)",pk:false,fk:false,nullable:false},{name:"CLIENT_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:true},{name:"STATUS",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false},{name:"HIRE_DATE",type:"DATE",pk:false,fk:false,nullable:true}]});
  addEntity({id:"CLIENT_MASTER",name:"CLIENT_MASTER",moduleId:"CLIENT",x:420,y:120,fields:[{name:"CLIENT_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"CLIENT_CODE",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false,unique:true},{name:"CLIENT_NAME",type:"VARCHAR2(200)",pk:false,fk:false,nullable:false},{name:"INDUSTRY",type:"VARCHAR2(100)",pk:false,fk:false,nullable:true},{name:"STATUS",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false}]});
  addEntity({id:"APP_USER",name:"APP_USER",moduleId:"USER",x:760,y:120,fields:[{name:"USER_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"USERNAME",type:"VARCHAR2(100)",pk:false,fk:false,nullable:false,unique:true},{name:"EMAIL",type:"VARCHAR2(150)",pk:false,fk:false,nullable:false},{name:"ACTIVE_YN",type:"CHAR(1)",pk:false,fk:false,nullable:false}]});
  addEntity({id:"APP_ROLE",name:"APP_ROLE",moduleId:"USER",x:760,y:360,fields:[{name:"ROLE_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"ROLE_NAME",type:"VARCHAR2(100)",pk:false,fk:false,nullable:false,unique:true}]});
  addEntity({id:"APP_PERMISSION",name:"APP_PERMISSION",moduleId:"USER",x:1020,y:360,fields:[{name:"PERMISSION_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"PERMISSION_CODE",type:"VARCHAR2(150)",pk:false,fk:false,nullable:false,unique:true},{name:"DESCRIPTION",type:"VARCHAR2(300)",pk:false,fk:false,nullable:true}]});
  addEntity({id:"TICKET",name:"TICKET",moduleId:"TICKETING",x:420,y:430,fields:[{name:"TICKET_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"CLIENT_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:true},{name:"ASSIGNED_TO",type:"NUMBER(19)",pk:false,fk:true,nullable:true},{name:"TITLE",type:"VARCHAR2(250)",pk:false,fk:false,nullable:false},{name:"STATUS",type:"VARCHAR2(30)",pk:false,fk:false,nullable:false},{name:"PRIORITY",type:"VARCHAR2(20)",pk:false,fk:false,nullable:false}]});
  addEntity({id:"TICKET_COMMENT",name:"TICKET_COMMENT",moduleId:"TICKETING",x:760,y:590,fields:[{name:"COMMENT_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"TICKET_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:false},{name:"USER_ID",type:"NUMBER(19)",pk:false,fk:true,nullable:false},{name:"COMMENT_TEXT",type:"CLOB",pk:false,fk:false,nullable:false}]});
  addEntity({id:"ARCHIVE_DOCUMENT",name:"ARCHIVE_DOCUMENT",moduleId:"ARCHIVE",x:1060,y:590,fields:[{name:"ARCHIVE_ID",type:"NUMBER(19)",pk:true,fk:false,nullable:false},{name:"SOURCE_TYPE",type:"VARCHAR2(50)",pk:false,fk:false,nullable:false},{name:"SOURCE_ID",type:"VARCHAR2(100)",pk:false,fk:false,nullable:false},{name:"FILE_NAME",type:"VARCHAR2(255)",pk:false,fk:false,nullable:false},{name:"FILE_PATH",type:"VARCHAR2(500)",pk:false,fk:false,nullable:false},{name:"RETAIN_UNTIL",type:"DATE",pk:false,fk:false,nullable:true}]});
  const addRel=(id,from,to,fromField,toField)=>{if(!project.relations.some(x=>x.id===id))project.relations.push({id,from,to,fromField,toField,cardinality:"1:N"});};
  addRel("REL-EMP-CLIENT","CLIENT_MASTER","EMPLOYEE_PROFILE","CLIENT_ID","CLIENT_ID");
  addRel("REL-USER-ROLE","APP_ROLE","APP_USER","ROLE_ID","USER_ID");
  addRel("REL-TICKET-CLIENT","CLIENT_MASTER","TICKET","CLIENT_ID","CLIENT_ID");
  addRel("REL-TICKET-USER","APP_USER","TICKET","USER_ID","ASSIGNED_TO");
  addRel("REL-COMMENT-TICKET","TICKET","TICKET_COMMENT","TICKET_ID","TICKET_ID");
  addRel("REL-COMMENT-USER","APP_USER","TICKET_COMMENT","USER_ID","USER_ID");

  const addApi=(x)=>{if(!project.apis.some(a=>a.id===x.id))project.apis.push(x);};
  addApi({id:"API-EMP-001",moduleId:"EMPLOYEE",method:"POST",path:"/api/employees",name:"Create Employee",permission:"EMPLOYEE.CREATE",status:"Draft",description:"Create an employee after authorization and validation.",inputs:"employeeNo, fullName, clientId, status, hireDate",rules:"Unique employee number; permitted client scope.",logic:"Authenticate → authorize → validate → persist → audit."});
  addApi({id:"API-CLI-001",moduleId:"CLIENT",method:"POST",path:"/api/clients",name:"Create Client",permission:"CLIENT.CREATE",status:"Draft",description:"Create a client master record.",inputs:"clientCode, clientName, industry, status",rules:"Unique client code.",logic:"Authenticate → authorize → validate → persist → audit."});
  addApi({id:"API-USR-001",moduleId:"USER",method:"PATCH",path:"/api/users/{id}/access",name:"Update User Access",permission:"SECURITY.EDIT",status:"Draft",description:"Assign roles and permissions to a user.",inputs:"userId, roles, permissions, navigation",rules:"Administrator privilege required.",logic:"Authenticate → authorize → validate access bundle → persist → audit."});
  addApi({id:"API-TKT-001",moduleId:"TICKETING",method:"POST",path:"/api/tickets",name:"Create Ticket",permission:"TICKET.CREATE",status:"Draft",description:"Create and route a ticket.",inputs:"title, description, clientId, priority, assignedTo",rules:"Queue and priority are required.",logic:"Validate → create ticket → assign → notify → audit."});
  addApi({id:"API-ARC-001",moduleId:"ARCHIVE",method:"POST",path:"/api/archive",name:"Archive Document",permission:"ARCHIVE.CREATE",status:"Draft",description:"Archive a document with retention metadata.",inputs:"sourceType, sourceId, fileName, filePath, retainUntil",rules:"Retention policy must be satisfied.",logic:"Validate → archive → index → audit."});
}

function normalizeProject(){
  project.modules ||= [];
  ensureRequiredModules();
  project.requirements ||= [];
  seedNewModuleArtifacts();
  project.screens ||= [];
  project.entities ||= [];
  project.relations ||= [];
  project.apis ||= [];
  project.logic ||= [];
  project.timeline ||= [];
  project.settings ||= {};
  project.project.comments ||= "";
  ["modules","requirements","screens","entities","relations","apis","logic","timeline"].forEach(k=>(project[k]||[]).forEach(x=>x.comments ||= ""));
  seedDefaultScreens();
  seedTimeline(false);
}

/* GitHub saveProject is defined above. */
async function writeProjectFile(payload, notify=true){
  if(!projectFileHandle) return false;
  try {
    const writable=await projectFileHandle.createWritable();
    await writable.write(payload);
    await writable.close();
    projectFilePathLabel=projectFileHandle.name || "Project JSON file";
    if(notify && window.showToast) showToast("Project JSON file updated");
    return true;
  } catch(e) {
    console.warn("Could not write project file",e);
    projectFileHandle=null;
    projectFilePathLabel="Browser storage (local)";
    if(notify && window.showToast) showToast("Could not update the JSON file; use Download JSON");
    return false;
  }
}
async function connectProjectFile(){
  if(!window.showOpenFilePicker){
    if(window.showToast)showToast("Direct file saving is not supported by this browser; use Download JSON");
    return false;
  }
  try {
    const [handle]=await window.showOpenFilePicker({multiple:false,types:[{description:"Project JSON",accept:{"application/json":[".json"]}}]});
    projectFileHandle=handle;
    const file=await handle.getFile();
    const text=await file.text();
    if(text.trim()){ project=JSON.parse(text); normalizeProject(); }
    projectFilePathLabel=handle.name || "Project JSON file";
    saveProject(false);
    if(window.showToast)showToast("Connected to "+projectFilePathLabel);
    if(window.render)window.render();
    return true;
  } catch(e) {
    if(e?.name!=="AbortError") { console.error(e); if(window.showToast)showToast("Could not connect the JSON file"); }
    return false;
  }
}
function projectFileStatus(){ return projectFilePathLabel; }
function scheduleSave(){
  if(project?.settings?.autosave===false) return;
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>saveProject(false), 300);
}
function installPersistence(){
  window.addEventListener('beforeunload',()=>saveProject(false));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveProject(false);});
  setInterval(()=>{if(project?.settings?.autosave!==false)saveProject(false);}, 5000);
}
function projectFileName(ext){
  return (project?.project?.name || "system-design").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()+ext;
}
function downloadTextProject(){
  const lines=[];
  lines.push(project.project.name, "=".repeat(project.project.name.length), "");
  lines.push("Project: "+(project.project.description||""), "Owner: "+(project.project.owner||""), "");
  lines.push("MODULES"); project.modules.forEach(m=>lines.push(`- ${m.id}: ${m.name} — ${m.description||""}`)); lines.push("");
  lines.push("REQUIREMENTS"); project.requirements.forEach(r=>lines.push(`[${r.id}] ${r.title} | ${moduleById(r.moduleId)?.name||r.moduleId} | ${r.status} | ${r.actor||""}\n  ${r.description||""}\n  Rule: ${r.rule||""}\n  Acceptance: ${r.acceptance||""}`)); lines.push("");
  lines.push("SCREENS"); project.screens.forEach(s=>lines.push(`[${s.id}] ${s.name} | ${moduleById(s.moduleId)?.name||s.moduleId} | ${s.status}\n  ${s.description||""}\n  Components: ${(s.components||[]).map(c=>c.label||c.type).join(", ")}`)); lines.push("");
  lines.push("ERD TABLES"); project.entities.forEach(e=>lines.push(`[${e.id}] ${e.name} | ${moduleById(e.moduleId)?.name||e.moduleId} | position ${e.x},${e.y}\n  ${(e.fields||[]).map(f=>`${f.name} ${f.type}${f.pk?" PK":""}${f.fk?" FK":""}${f.nullable===false?" NOT NULL":""}`).join("\n  ")}`)); lines.push("");
  lines.push("RELATIONSHIPS"); project.relations.forEach(r=>lines.push(`[${r.id}] ${r.from}.${r.fromField} -> ${r.to}.${r.toField} (${r.cardinality||""})`)); lines.push("");
  lines.push("BACKEND APIS"); project.apis.forEach(a=>lines.push(`[${a.id}] ${a.method} ${a.path} | ${a.name} | ${a.permission||""}\n  ${a.description||""}\n  Logic: ${a.logic||""}`)); lines.push("");
  lines.push("BACKEND LOGIC"); project.logic.forEach(l=>lines.push(`[${l.id}] ${l.name} | ${l.trigger||""}\n  ${(l.steps||[]).map((x,i)=>`${i+1}. ${x}`).join("\n  ")}`)); lines.push("");
  lines.push("TIMELINE / TASKS"); (project.timeline||[]).forEach(t=>lines.push(`[${t.id}] ${t.name} | ${moduleById(t.moduleId)?.name||t.moduleId} | ${t.start||""} -> ${t.end||""} | ${t.status||""}`)); lines.push("");
  lines.push("REFERENCE IMAGES"); (project.references||[]).forEach(r=>lines.push(`[${r.id}] ${r.title||"Untitled"} | ${r.type||"Reference"} | ${moduleById(r.moduleId)?.name||r.moduleId||"Project"} | ${r.screenId||""}`));
  const blob=new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=projectFileName(".txt"); a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function exportProject(){
  saveProject(false);
  const blob = new Blob([JSON.stringify(project,null,2)], {type:"application/json;charset=utf-8"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = projectFileName(".json"); a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  if(window.showToast)showToast("Complete project JSON backup downloaded");
}

function resetProject(){
  project = clone(DEFAULT_PROJECT);
  saveProject(false);
}

function exportProject(){
  saveProject(false);
  const blob=new Blob([JSON.stringify(project,null,2)],{type:"application/json;charset=utf-8"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=projectFileName(".json"); a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  if(window.showToast)showToast("Complete project JSON downloaded");
}

function importProject(file){
  const reader = new FileReader();
  reader.onload = () => {
    try {
      project = JSON.parse(reader.result);
      normalizeProject();
      projectFileHandle=null;
      projectFilePathLabel="Browser storage (local)";
      saveProject(false);
      location.reload();
    } catch(e) { alert("Invalid project JSON"); }
  };
  reader.readAsText(file);
}
