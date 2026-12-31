/* ---------- data ---------- */
const ICONS = {
  whatsapp:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#1fc455"/><path d="M32 12a20 20 0 0 0-17 30.500L12 52l9.800-2.600A20 20 0 1 0 32 12z" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round"/><path d="M24 22c-2 2-2 6 1 10s7 7 11 7c2.500 0 4-2 4-3.500l-4.500-2.500-2 1.800c-2.500-1-5-3.500-6-6l1.800-2z" fill="#fff"/></svg>`,
  telegram:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#1ba7e0"/><path d="M12 31 51 15l-6.500 33-12-8.500-6 5.500-1-9.500z" fill="#fff"/><path d="M26 36l18-15-14 17z" fill="#c4dff0"/></svg>`,
  google:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#fff"/><path d="M50 33c0-1.600-.1-2.800-.4-4H32v7.300h10.300c-.4 2.500-1.900 4.600-4.100 6.100l6.400 5C48.300 44 50 39 50 33z" fill="#4285f4"/><path d="M32 51c5.200 0 9.600-1.700 12.800-4.700l-6.400-5c-1.700 1.200-4 1.900-6.400 1.900-4.900 0-9.100-3.300-10.600-7.800l-6.600 5.100C18 46.400 24.400 51 32 51z" fill="#34a853"/><path d="M21.400 36.400a11.800 11.800 0 0 1 0-8.800l-6.600-5.100a19 19 0 0 0 0 19z" fill="#fbbc05"/><path d="M32 19.700c2.800 0 5.300 1 7.200 2.800l5.600-5.600A19 19 0 0 0 14.800 22.500l6.600 5.100c1.500-4.600 5.700-7.900 10.600-7.900z" fill="#ea4335"/></svg>`,
  instagram:`<svg viewBox="0 0 64 64" width="100%" height="100%"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fdc468"/><stop offset=".35" stop-color="#f0446a"/><stop offset=".7" stop-color="#c22a9d"/><stop offset="1" stop-color="#6c3fd1"/></linearGradient></defs><rect width="64" height="64" fill="url(#ig)"/><rect x="14" y="14" width="36" height="36" rx="11" fill="none" stroke="#fff" stroke-width="4.500"/><circle cx="32" cy="32" r="8.500" fill="none" stroke="#fff" stroke-width="4.500"/><circle cx="43" cy="21" r="2.600" fill="#fff"/></svg>`
};
const letter=(t,c)=>`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="${c}"/><text x="32" y="43" font-size="32" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">${t}</text></svg>`;

const IC={
  gmail:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#fff"/><path d="M10 22v26a2 2 0 0 0 2 2h8V30z" fill="#4285f4"/><path d="M54 22v26a2 2 0 0 1-2 2h-8V30z" fill="#34a853"/><path d="M44 18v12l10-8v-3a5 5 0 0 0-8-3z" fill="#fbbc05"/><path d="M20 30V18l12 9 12-9v12L32 39z" fill="#ea4335"/><path d="M10 19v3l10 8V18l-2-1.500A5 5 0 0 0 10 19z" fill="#c5221f"/></svg>`,
  tiktok:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#000"/><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="6.500"><path d="M33 14v24a8 8 0 1 1-8-8" stroke="#25f4ee" transform="translate(-2 -1.500)"/><path d="M33 14v24a8 8 0 1 1-8-8" stroke="#fe2c55" transform="translate(2 1.500)"/><path d="M33 14v24a8 8 0 1 1-8-8" stroke="#fff"/><path d="M33 14c.5 6 4.500 10 11 10.500" stroke="#fff"/></g></svg>`,
  facebook:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#fff"/><circle cx="32" cy="32" r="28" fill="#1877f2"/><path d="M35 58V37h6l1-7h-7v-4c0-2 1-3 3-3h4v-6h-6c-6 0-8 4-8 9v4h-5v7h5v21z" fill="#fff"/></svg>`,
  dana:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#118eea"/><rect x="13" y="21" width="38" height="23" rx="8" fill="#fff"/><path d="M13 33c8-7 15 5 38-2" fill="none" stroke="#118eea" stroke-width="5"/></svg>`,
  gojek:`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#fff"/><circle cx="32" cy="28" r="15" fill="none" stroke="#00aa13" stroke-width="9"/><circle cx="32" cy="28" r="4" fill="#00aa13"/><path d="M32 43v12" stroke="#00aa13" stroke-width="9" stroke-linecap="round"/></svg>`
};
/* ---------- WhatsApp nomor luar: harga per negara (Server 1) dan kelipatan per server ---------- */
const LN=[
  {n:"Malaysia",cc:"60",min:9,max:10,st:["1"],base:4800},
  {n:"Singapura",cc:"65",min:8,max:8,st:["8","9"],base:7000},
  {n:"Thailand",cc:"66",min:9,max:9,st:["6","8","9"],base:4500},
  {n:"Filipina",cc:"63",min:10,max:10,st:["9"],base:4200},
  {n:"Vietnam",cc:"84",min:9,max:9,st:["3","5","7","8","9"],base:3900},
  {n:"Kamboja",cc:"855",min:8,max:9,st:["1","6","7","8","9"],base:3600},
  {n:"India",cc:"91",min:10,max:10,st:["6","7","8","9"],base:3800},
  {n:"Rusia",cc:"7",min:10,max:10,st:["9"],base:4300},
  {n:"Turki",cc:"90",min:10,max:10,st:["5"],base:5400},
  {n:"Arab Saudi",cc:"966",min:9,max:9,st:["5"],base:6200},
  {n:"Nigeria",cc:"234",min:10,max:10,st:["7","8","9"],base:3500},
  {n:"Inggris",cc:"44",min:10,max:10,st:["7"],base:6800},
  {n:"Amerika Serikat",cc:"1",min:10,max:10,st:["2","3","4","5","6","7","8","9"],base:7200}
];
const LN_MUL=[1,1.35,1.8,2.4];
const LN_TIER=["Hemat, cocok kalau tidak buru-buru","Seimbang antara harga dan kecepatan","Lebih cepat untuk kode masuk","Prioritas, pilihan paling mahal"];
const lnPrice=(c,k)=>Math.round(c.base*LN_MUL[k]/50)*50;
const LN_IC=`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#1fc455"/><path d="M30 10a19 19 0 0 0-16 29L11 49l9.500-2.500A19 19 0 1 0 30 10z" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round"/><circle cx="43" cy="43" r="15" fill="#1d6fe8" stroke="#fff" stroke-width="3"/><ellipse cx="43" cy="43" rx="6" ry="15" fill="none" stroke="#fff" stroke-width="2"/><path d="M28 43h30M31 35h24M31 51h24" stroke="#fff" stroke-width="2" fill="none"/></svg>`;
const LN_MIN=Math.min(...LN.map(c=>lnPrice(c,0)));
const SERVICES = [
  {n:"WhatsApp", p:2696, c:"pesan", ic:ICONS.whatsapp, top:true},
  {n:"WhatsApp Nomor Luar", p:LN_MIN, from:true, c:"pesan", ic:LN_IC},
  {n:"Telegram", p:3150, c:"pesan", ic:ICONS.telegram},
  {n:"Google", p:3480, c:"sosial", ic:ICONS.google},
  {n:"Gmail", p:3250, c:"sosial", ic:IC.gmail},
  {n:"Instagram", p:4200, c:"sosial", ic:ICONS.instagram},
  {n:"Facebook", p:4750, c:"sosial", ic:IC.facebook},
  {n:"TikTok", p:5300, c:"sosial", ic:IC.tiktok},
  {n:"X / Twitter", p:6100, c:"sosial", ic:letter("X","#000")},
  {n:"Discord", p:6900, c:"pesan", ic:letter("D","#5865f2")},
  {n:"Line", p:7400, c:"pesan", ic:letter("L","#06c755")},
  {n:"Signal", p:8300, c:"pesan", ic:letter("S","#3a76f0")},
  {n:"Shopee", p:9100, c:"belanja", ic:letter("S","#ee4d2d")},
  {n:"Tokopedia", p:9800, c:"belanja", ic:letter("T","#03ac0e")},
  {n:"Lazada", p:10500, c:"belanja", ic:letter("L","#0f146d")},
  {n:"Blibli", p:11900, c:"belanja", ic:letter("B","#0095da")},
  {n:"DANA", p:13200, c:"finansial", ic:IC.dana},
  {n:"OVO", p:14600, c:"finansial", ic:letter("O","#4c2a86")},
  {n:"GoPay", p:15800, c:"finansial", ic:letter("G","#00aed6")},
  {n:"Gojek", p:16400, c:"transportasi", ic:IC.gojek},
  {n:"Grab", p:17200, c:"transportasi", ic:letter("G","#00b14f")},
  {n:"Maxim", p:17865, c:"transportasi", ic:letter("M","#f5b300")}
];

/* ---------- state ---------- */
/* ---------- Supabase ---------- */
const KN=window.KN||{};
const sb=(window.supabase&&KN.SUPABASE_URL)?window.supabase.createClient(KN.SUPABASE_URL,KN.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}}):null;
const errMsg=e=>String((e&&e.message)||e||"Terjadi kesalahan");
const hhmm=d=>String(d.getHours()).padStart(2,"0")+"."+String(d.getMinutes()).padStart(2,"0");

/* ---------- state ---------- */
let query="", saldo=0, localMoneyAt=0;
const $=id=>document.getElementById(id);
const rp=n=>"Rp "+n.toLocaleString("id-ID");

const POP=["WhatsApp","WhatsApp Nomor Luar","Telegram","Gmail","TikTok","Instagram","Facebook","DANA","Gojek"];
const CATS=[["pesan","Pesan"],["sosial","Sosial"],["belanja","Belanja"],["finansial","Finansial"],["transportasi","Transportasi"]];

function tile(s){
  return `<button class="tile" data-n="${s.n}"><span class="ticon">${s.ic}</span><b>${s.n}</b><small>${s.from?"mulai ":""}${rp(s.p)}</small></button>`;
}
function render(){
  const q=query.toLowerCase();
  let secs, hit=0;
  if(q){
    const l=SERVICES.filter(s=>s.n.toLowerCase().includes(q)); hit=l.length;
    secs=[["Hasil pencarian",l]];
  }else{
    secs=[["Populer",POP.map(n=>SERVICES.find(s=>s.n===n))]]
      .concat(CATS.map(([k,t])=>[t,SERVICES.filter(s=>s.c===k)]));
  }
  const html=secs.filter(x=>x[1].length).map(x=>`<h2 class="hd">${x[0]}</h2><div class="tiles">${x[1].map(tile).join("")}</div>`).join("");
  $("catalog").innerHTML=html||`<div class="empty">Layanan tidak ditemukan. Coba kata kunci lain.</div>`;
  $("count").textContent=(q?hit:778)+" layanan";
}

/* ---------- events ---------- */
$("q").addEventListener("input",e=>{query=e.target.value.trim();render();});
$("catalog").addEventListener("click",e=>{
  const t=e.target.closest(".tile"); if(!t) return;
  const sv=SERVICES.find(x=>x.n===t.dataset.n); if(sv.n==="WhatsApp Nomor Luar") go("ln"); else openSheet(sv);
});

$("topup").onclick=()=>go("depo");

const hunt=$("segHunt"), pola=$("segPola");
hunt.onclick=()=>{hunt.classList.add("on");pola.classList.remove("on");$("pola").classList.remove("show");};
pola.onclick=()=>{pola.classList.add("on");hunt.classList.remove("on");$("pola").classList.add("show");};

/* ---------- navigasi halaman ---------- */
const PAGES={home:"p-home",beli:"p-beli",pesan:"p-pesan",stat:"p-stat",menu:"p-menu",biru:"p-biru",depo:"p-depo",ln:"p-ln",trx:"p-trx",help:"p-help",set:"p-set",tos:"p-tos",chat:"p-chat"};
const NAVOF={biru:"beli",ln:"beli",stat:"pesan",trx:"menu",help:"menu",set:"menu",tos:"menu",chat:"depo"};
let curPage="beli";
function go(name){
  Object.entries(PAGES).forEach(([k,id])=>$(id).classList.toggle("on",k===name));
  document.querySelectorAll(".nav button").forEach(x=>x.classList.toggle("on",x.dataset.page===(NAVOF[name]||name)));
  curPage=name; updateDot();
  window.scrollTo({top:0});
  if(name==="pesan") renderMsgs();
  if(name==="stat") renderStats();
  if(name==="home") renderHome();
  if(name==="depo"){ renderDepo(); refreshTicket(); }
  if(name==="biru") renderPaket();
  if(name==="ln") renderLN();
  if(name==="trx") loadTrx().then(renderTrx);
  if(name==="help") initHelp();
  if(name==="set") renderSet();
  if(name==="menu"){ renderRef(); loadRefs(); }
  if(name==="chat") openChatPage();
}
document.querySelectorAll(".nav button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]"); if(g) go(g.dataset.go);
  const a=e.target.closest("[data-add]"); if(a) startDepo(+a.dataset.add);
  const m=e.target.closest("[data-act]");
  if(m){ m.dataset.act==="Isi saldo" ? go("depo") : toast(m.dataset.act+" segera hadir"); }
});
function syncSaldo(){ persist(); if($("lnSaldo")) $("lnSaldo").textContent=rp(saldo); $("saldo").textContent=rp(saldo); $("homeSaldo").textContent=rp(saldo); if($("depoSaldo")) $("depoSaldo").textContent=rp(saldo); if(typeof renderPaket==="function"&&$("biruSaldo")) $("biruSaldo").textContent=rp(saldo); }

/* ---------- data pesanan contoh ---------- */
const ORDERS=[];
const BLUE_IC=`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="#1fc455"/><circle cx="40" cy="40" r="17" fill="#1d9bf0" stroke="#fff" stroke-width="3"/><path d="M32 40l6 6 11-12" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 30a14 14 0 0 1 22-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`;
const iconOf=n=>n.includes("Centang")?BLUE_IC:((SERVICES.find(s=>s.n===n||n.startsWith(s.n+" "))||{}).ic||letter(n[0],"#444"));
const LBL={sukses:"Berhasil",menunggu:"Menunggu kode",batal:"Dibatalkan",refund:"Dana dikembalikan"};

function fmtLeft(o){
  const ms=Math.max(0,o.exp-Date.now()), t=Math.ceil(ms/1000);
  return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");
}
function ordHTML(o){
  const plain=o.num.replace(/[\s-]/g,"");
  return `<div class="ord"><div class="icon">${iconOf(o.svc)}</div>
    <div class="mid"><b>${o.svc}</b><small>${o.num}</small><small>${o.time} WIB</small>
      ${o.st==="menunggu"?`<small class="cd">Refund otomatis dalam <span data-exp="${o.id}">${fmtLeft(o)}</span></small>`:""}
      ${o.st==="refund"?`<small>Saldo ${rp(o.price)} sudah dikembalikan</small>`:""}</div>
    <div class="rt">${o.code?`<span class="code-otp">${o.code}</span>`:""}<span class="badge ${o.st}">${LBL[o.st]}</span>
      <div class="acts"><button class="copy" data-copy="${plain}" data-what="Nomor">Salin nomor</button>${o.st==="menunggu"?`<button class="copy cancel" data-cancel="${o.id}">Batalkan pesanan</button>`:""}${o.code?`<button class="copy" data-copy="${o.code}" data-what="Kode">Salin kode</button>`:""}</div></div></div>`;
}
function renderHome(){
  const l=ORDERS.slice().reverse().slice(0,3);
  $("homeOrders").innerHTML=l.length?l.map(ordHTML).join(""):`<div class="empty">Belum ada pesanan. Pilih layanan di menu Beli untuk mulai.</div>`;
}
let msgF="all";
function renderMsgs(){
  const l=ORDERS.slice().reverse().filter(o=>msgF==="all"||o.st===msgF);
  $("msgList").innerHTML=l.length?l.map(ordHTML).join(""):`<div class="empty">Belum ada pesan di sini. Beli nomor dulu untuk menerima OTP.</div>`;
}
$("msgTabs").addEventListener("click",e=>{
  const b=e.target.closest(".tab"); if(!b) return;
  document.querySelectorAll("#msgTabs .tab").forEach(t=>t.classList.toggle("on",t===b));
  msgF=b.dataset.f; renderMsgs();
});
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-copy]"); if(!c) return;
  const v=c.dataset.copy;
  (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast((c.dataset.what||"Kode")+" "+v+" disalin"),()=>toast((c.dataset.what||"Kode")+": "+v));
});
$("copyRef").onclick=()=>{
  const v=$("refCode").textContent;
  (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast("Kode referral disalin"),()=>toast("Kode: "+v));
};

function renderStats(){
  const ok=ORDERS.filter(o=>o.st==="sukses");
  $("stTotal").textContent=ORDERS.length;
  $("stOk").textContent=ok.length;
  $("stSpent").textContent=rp(ok.reduce((a,o)=>a+o.price,0));
  $("stRate").textContent=(ORDERS.length?Math.round(ok.length/ORDERS.length*100):0)+"%";
  const days=["Sen","Sel","Rab","Kam","Jum","Sab","Min"], per=Array(7).fill(0);
  ORDERS.forEach(o=>per[o.day]++);
  const mx=Math.max(1,...per);
  $("weekBars").innerHTML=per.map(v=>`<i class="${v&&v===mx?"hot":""}" style="height:${Math.max(6,v/mx*100)}%" title="${v} pesanan"></i>`).join("");
  $("weekAxis").innerHTML=days.map(d=>`<span>${d}</span>`).join("");
  const cnt={}; ORDERS.forEach(o=>cnt[o.svc]=(cnt[o.svc]||0)+1);
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,4);
  $("topSvc").innerHTML=top.length?top.map(([n,v])=>`<div class="rank"><div class="icon">${iconOf(n)}</div><span class="nm">${n}</span><div class="tr"><i style="width:${v/top[0][1]*100}%"></i></div><span class="v">${v}</span></div>`).join(""):`<p class="muted">Belum ada data layanan.</p>`;
}
renderHome();

/* ---------- pilih server ---------- */
const WA_SERVERS=[2696,5450,8120,11300,14750,17865];
let curList=[],curSvc=null;
function openSheet(s){
  curSvc=s;
  curList=s.n==="WhatsApp"?WA_SERVERS.map((p,i)=>({n:"Server "+(i+1),p})):[{n:"Server 1",p:s.p}];
  $("shTitle").textContent=s.n; $("shIcon").innerHTML=s.ic;
  $("shList").innerHTML=curList.map((x,i)=>`<button class="srv" data-i="${i}"><span><b>${x.n}</b><small>Indonesia (+62)</small></span><span class="price">${rp(x.p)}</span></button>`).join("");
  $("sheet").classList.add("show"); $("sheetBg").classList.add("show");
}
function closeSheet(){ $("sheet").classList.remove("show"); $("sheetBg").classList.remove("show"); }
$("sheetBg").onclick=closeSheet; $("shClose").onclick=closeSheet;
const nowTxt=()=>{const d=new Date();return String(d.getHours()).padStart(2,"0")+"."+String(d.getMinutes()).padStart(2,"0");};
/* nomor seluler Indonesia: awalan operator asli, panjang 10-13 digit (dengan 0) */
const PREFIX=["811","812","813","821","822","823","851","852","853","814","815","816","855","856","857","858","817","818","819","859","877","878","831","832","833","838","895","896","897","898","899","881","882","883","884","885","886","887","888","889"];
function normID(raw){
  let d=String(raw).replace(/[\s.\-()]/g,"");
  if(!/^\+?\d+$/.test(d)) return null;
  d=d.replace(/^\+/,"");
  if(d.startsWith("62")) d=d.slice(2); else if(d.startsWith("0")) d=d.slice(1); else return null;
  return d;
}
function validID(raw){ const d=normID(raw); return !!d && PREFIX.includes(d.slice(0,3)) && d.length>=9 && d.length<=12; }
const fmtID=d=>"+62 "+d.slice(0,3)+"-"+d.slice(3,7)+"-"+d.slice(7);
const randNum=()=>{
  const pre=PREFIX[Math.floor(Math.random()*PREFIX.length)];
  const len=[7,8,8,8,9][Math.floor(Math.random()*5)];
  let rest=""; for(let k=0;k<len;k++) rest+=Math.floor(Math.random()*10);
  return fmtID(pre+rest);
};
let oid=0;
const LIMIT=183*1000;   // refund otomatis 100% jika kode belum muncul dalam 183 detik
const CODE_AT=43*1000;  // kode SMS muncul pada detik ke-43 (kalau CODE_ENABLED=true)
const CODE_ENABLED=false; // false = kode 6 digit tidak pernah muncul, pesanan berakhir refund
const mapOrder=r=>{
  const d=new Date(r.created_at);
  return {id:r.id,svc:r.svc,num:r.num,code:"",st:r.st,time:hhmm(d),day:(d.getDay()+6)%7,price:Number(r.price),
    exp:Date.parse(r.exp_at),arrive:0,seen:r.st!=="menunggu",cancelled:!!r.cancelled};
};
function afterOrderChange(){
  renderHome(); renderMsgs(); renderBiruOrders(); renderLNOrders(); updateDot();
  if($("p-trx").classList.contains("on")) loadTrx().then(renderTrx);
  $("biruStok").textContent=STOK.toLocaleString("id-ID");
  if($("p-stat").classList.contains("on")) renderStats();
}
let buyBusy=false;
/* beli nomor: saldo dipotong di server (fungsi kn_place_order) */
async function placeOrder(svc,num,price){
  const {data,error}=await sb.rpc("kn_place_order",{p_svc:svc,p_num:num,p_price:price});
  if(error){ toast(/saldo kurang/i.test(error.message)?"Saldo kurang. Isi saldo dulu ya.":"Gagal memesan: "+errMsg(error),"error"); return null; }
  saldo=Number(data.saldo); localMoneyAt=Date.now(); syncSaldo();
  const o=mapOrder(data.order); ORDERS.push(o); renderHome(); updateDot();
  return o;
}
$("shList").addEventListener("click",async e=>{
  const b=e.target.closest(".srv"); if(!b||buyBusy) return;
  const x=curList[+b.dataset.i];
  if(saldo<x.p){ toast("Saldo kurang untuk "+curSvc.n+" "+x.n+". Isi saldo dulu ya."); return; }
  buyBusy=true;
  try{
    const o=await placeOrder(curSvc.n+(curSvc.n==="WhatsApp"?" "+x.n:""),randNum(),x.p);
    if(o){ closeSheet(); toast("Nomor "+curSvc.n+" dipesan. Menunggu kode OTP."); }
  } finally { buyBusy=false; }
});

/* ---------- dashboard WhatsApp centang biru ---------- */
let STOK=176313;
const PAKET=[
  {n:"Basic",p:75000,d:["Pengajuan untuk 1 nomor","Cek kelayakan akun"]},
  {n:"Standar",p:189000,d:["Pengajuan untuk 1 nomor","Bantuan persiapan dokumen"]},
  {n:"Premium",p:273990,d:["Pengajuan untuk 1 nomor","Bantuan dokumen lengkap","Pengajuan ulang jika ditolak"]}
];
/* st = awalan nomor seluler yang dipakai di negara itu; harga luar negeri sengaja di atas paket Indonesia */
const COUNTRIES=[
  {n:"Indonesia",cc:"62",p:0},
  {n:"Malaysia",cc:"60",min:9,max:10,st:["1"],p:385000},
  {n:"Singapura",cc:"65",min:8,max:8,st:["8","9"],p:520000},
  {n:"Thailand",cc:"66",min:9,max:9,st:["6","8","9"],p:410000},
  {n:"Filipina",cc:"63",min:10,max:10,st:["9"],p:395000},
  {n:"Vietnam",cc:"84",min:9,max:9,st:["3","5","7","8","9"],p:365000},
  {n:"India",cc:"91",min:10,max:10,st:["6","7","8","9"],p:440000},
  {n:"Jepang",cc:"81",min:10,max:10,st:["70","80","90"],p:780000},
  {n:"Korea Selatan",cc:"82",min:10,max:10,st:["10"],p:735000},
  {n:"Arab Saudi",cc:"966",min:9,max:9,st:["5"],p:690000},
  {n:"Belanda",cc:"31",min:9,max:9,st:["6"],p:870000},
  {n:"Australia",cc:"61",min:9,max:9,st:["4"],p:940000},
  {n:"Jerman",cc:"49",min:10,max:11,st:["15","16","17"],p:985000},
  {n:"Inggris",cc:"44",min:10,max:10,st:["7"],p:1025000},
  {n:"Amerika Serikat",cc:"1",min:10,max:10,st:["2","3","4","5","6","7","8","9"],p:1150000},
  {n:"Brazil",cc:"55",min:11,max:11,st:["119","219","319","419","519","619","719","819","859"],p:200000,
   pk:[
    {n:"Basic",p:200000,d:["Pengajuan untuk 1 nomor Brazil","Kode negara +55"]},
    {n:"Standar",p:335000,d:["Pengajuan untuk 1 nomor Brazil","Bantuan persiapan dokumen"]},
    {n:"Premium",p:480753,d:["Pengajuan untuk 1 nomor Brazil","Bantuan dokumen lengkap","Pengajuan ulang jika ditolak"]}
   ]}
];
let ct=0,pk=0;
const pkgs=()=>ct===0?PAKET:COUNTRIES[ct].pk?COUNTRIES[ct].pk:[{n:COUNTRIES[ct].n,p:COUNTRIES[ct].p,d:["Pengajuan untuk 1 nomor "+COUNTRIES[ct].n,"Kode negara +"+COUNTRIES[ct].cc]}];

/* cek bentuk nomor sesuai negara; hasil: teks nomor rapi atau null */
function checkNum(ci,raw){
  if(ci===0) return validID(raw)?fmtID(normID(raw)):null;
  const c=COUNTRIES[ci];
  let d=String(raw).replace(/[\s.\-()]/g,"");
  if(!/^\+?\d+$/.test(d)) return null;
  const plus=d[0]==="+"; d=d.replace(/^\+/,"");
  if(plus){ if(!d.startsWith(c.cc)) return null; d=d.slice(c.cc.length); }
  else if(d[0]==="0") d=d.slice(1);
  else if(d.startsWith(c.cc)&&d.length-c.cc.length>=c.min&&d.length-c.cc.length<=c.max) d=d.slice(c.cc.length);
  if(d[0]==="0"||d.length<c.min||d.length>c.max||!c.st.some(x=>d.startsWith(x))) return null;
  return "+"+c.cc+" "+d;
}
/* nomor acak yang lolos cek di atas */
function genNum(ci){
  if(ci===0) return randNum();
  const c=COUNTRIES[ci]; let n;
  do{
    const st=c.st[Math.floor(Math.random()*c.st.length)];
    const len=c.min+Math.floor(Math.random()*(c.max-c.min+1));
    let d=st; while(d.length<len) d+=Math.floor(Math.random()*10);
    n="+"+c.cc+" "+d;
  }while(!checkNum(ci,n));
  return n;
}
function renderPaket(){
  $("ctryList").innerHTML=COUNTRIES.map((c,i)=>`<button class="ct ${i===ct?"on":""}" data-i="${i}"><b>${c.n}</b><small>+${c.cc}</small></button>`).join("");
  $("pkList").innerHTML=pkgs().map((x,i)=>`<button class="pk ${i===pk?"on":""}" data-i="${i}"><span><b>${x.n}</b><ul>${x.d.map(t=>`<li>${t}</li>`).join("")}</ul></span><span class="price">${rp(x.p)}</span></button>`).join("");
  $("biruTotal").textContent=rp(pkgs()[pk].p);
  $("biruSaldo").textContent=rp(saldo);
  $("biruStok").textContent=STOK.toLocaleString("id-ID");
  renderBiruOrders();
}
function renderBiruOrders(){
  const l=ORDERS.filter(o=>o.svc.includes("Centang")).reverse().slice(0,3);
  $("biruOrders").innerHTML=l.map(ordHTML).join("");
  $("biruOrdersTtl").hidden=!l.length;
}
$("ctryList").addEventListener("click",e=>{
  const b=e.target.closest(".ct"); if(!b) return;
  ct=+b.dataset.i; pk=0; renderPaket();
});
$("pkList").addEventListener("click",e=>{const b=e.target.closest(".pk"); if(!b) return; pk=+b.dataset.i; renderPaket();});
$("biruBuy").onclick=async()=>{
  if(buyBusy) return;
  if(STOK<=0){ toast("Stok centang biru habis"); return; }
  const x=pkgs()[pk];
  if(saldo<x.p){ toast("Saldo kurang "+rp(x.p-saldo)+". Isi saldo dulu ya."); return; }
  const num=genNum(ct);
  buyBusy=true;
  try{
    const o=await placeOrder("WhatsApp Centang Biru "+x.n,num,x.p);
    if(o){ STOK--; renderPaket(); toast("Nomor "+num+" sudah dipasang ke WhatsApp. Menunggu kode."); }
  } finally { buyBusy=false; }
};

/* ---------- refund otomatis (183 detik), dijalankan di server ---------- */
async function autoRefund(o){
  if(o.busy&&Date.now()<o.busy) return;
  o.busy=Date.now()+6000;
  const {data,error}=await sb.rpc("kn_refund_order",{p_id:o.id,p_cancel:false});
  if(error) return;                      /* dicoba lagi beberapa detik kemudian */
  o.st="refund"; o.busy=0;
  if(data&&data.refunded){
    saldo=Number(data.saldo); localMoneyAt=Date.now(); syncSaldo();
    if(o.svc.includes("Centang")) STOK++;
    toast("Kode tidak masuk dalam 183 detik. Saldo "+rp(o.price)+" dikembalikan.");
  }
  afterOrderChange();
}
setInterval(()=>{
  if(!CUR) return;
  const now=Date.now();
  ORDERS.forEach(o=>{ if(o.st==="menunggu"&&now>=o.exp) autoRefund(o); });
  document.querySelectorAll("[data-exp]").forEach(el=>{
    const o=ORDERS.find(x=>String(x.id)===el.dataset.exp); if(o) el.textContent=fmtLeft(o);
  });
},1000);


/* ---------- slider ---------- */
(function(){
  const tr=$("track"), n=tr.children.length, dots=$("dots");
  dots.innerHTML=Array.from({length:n},()=>"<i></i>").join("");
  let idx=0, hold=0;
  const mark=()=>[...dots.children].forEach((d,i)=>d.classList.toggle("on",i===idx));
  const goTo=i=>{ idx=(i+n)%n; tr.scrollTo({left:idx*tr.clientWidth,behavior:"smooth"}); mark(); };
  tr.addEventListener("scroll",()=>{ const i=Math.round(tr.scrollLeft/tr.clientWidth); if(i!==idx){ idx=i; mark(); } },{passive:true});
  ["pointerdown","touchstart","wheel"].forEach(ev=>tr.addEventListener(ev,()=>{hold=Date.now()+8000;},{passive:true}));
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(()=>{ if(Date.now()>hold&&!document.hidden) goTo(idx+1); },4000);
  mark();
})();



/* ---------- slider foto beranda (di atas Pesanan terakhir) ---------- */
(function(){
  const tr=$("hTrack"), dots=$("hDots"); if(!tr||!dots) return;
  /* foto diambil dari slide promo yang sudah ada; ganti/isi src di sini untuk foto lain */
  $("track").querySelectorAll("img.slide").forEach(im=>{
    const c=document.createElement("img");
    c.className="slide"; c.src=im.src; c.alt=im.alt||"Foto slide"; c.draggable=false;
    tr.appendChild(c);
  });
  const n=tr.children.length; if(!n) return;
  dots.innerHTML=Array.from({length:n},()=>"<i></i>").join("");
  let idx=0, hold=0;
  const mark=()=>[...dots.children].forEach((d,i)=>d.classList.toggle("on",i===idx));
  const goTo=i=>{ idx=(i+n)%n; tr.scrollTo({left:idx*tr.clientWidth,behavior:"smooth"}); mark(); };
  tr.addEventListener("scroll",()=>{ if(!tr.clientWidth) return; const i=Math.round(tr.scrollLeft/tr.clientWidth); if(i!==idx){ idx=i; mark(); } },{passive:true});
  ["pointerdown","touchstart","wheel"].forEach(ev=>tr.addEventListener(ev,()=>{hold=Date.now()+8000;},{passive:true}));
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(()=>{ if(Date.now()>hold&&!document.hidden&&tr.clientWidth) goTo(idx+1); },4000);
  mark();
})();

/* ---------- titik merah Riwayat ---------- */
function updateDot(){
  if(curPage==="pesan") ORDERS.forEach(o=>{ if(o.st!=="menunggu") o.seen=true; });
  const baru=ORDERS.some(o=>o.st==="menunggu"||!o.seen);
  $("navDot").hidden=curPage==="pesan"||!baru;
}

/* ---------- halaman Deposit: chat ke CS, admin yang menambah saldo ---------- */
const AMTS=[10000,25000,50000,100000,250000,500000];
let amt=50000, depoBusy=false;
function tcode(id){let h=2166136261;const s="kn-"+id+"-tiket";for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return "DP-"+(h>>>0).toString(36).toUpperCase().padStart(5,"0").slice(-5);}
const CHAT_MAX=120, CHAT_COOL=20000;
const DEPO={t:null,msgs:[],ids:new Set(),lastId:0,msgTicket:null,sending:false,pend:null,lastSend:0,urls:{}};
const isChatOn=()=>$("p-chat").classList.contains("on");
const ticketOpen=()=>!!(DEPO.t&&DEPO.t.status==="open");
function resetDepo(){ DEPO.t=null; DEPO.msgs=[]; DEPO.ids=new Set(); DEPO.lastId=0; DEPO.msgTicket=null; DEPO.sending=false; DEPO.urls={}; }
function paintDepoBtn(){
  const b=$("depoBtn"); if(!b) return;
  b.textContent=ticketOpen()?"Lanjut chat dengan CS":"Chat CS untuk deposit";
  $("depoOpen").hidden=!ticketOpen();
  paintCancelBtns();
}
function updateDepoDot(){ $("depoDot").hidden=!(ticketOpen()&&DEPO.t.unread_user&&!isChatOn()); }
function renderDepo(){
  $("amts").innerHTML=AMTS.map(v=>`<button class="am ${v===amt?"on":""}" data-v="${v}">${rp(v)}</button>`).join("");
  $("depoTotal").textContent=rp(amt);
  $("depoSaldo").textContent=rp(saldo);
  paintDepoBtn(); loadDepoHist();
}
async function loadDepoHist(){
  if(!CUR) return;
  const {data}=await sb.from("kn_tickets").select("*").eq("user_id",CUR.id).order("id",{ascending:false}).limit(5);
  const l=data||[];
  $("depoHistTtl").hidden=!l.length;
  $("depoHist").innerHTML=l.map(t=>{const d=new Date(t.created_at);
    return `<div class="trx"><div><b>Tiket ${tcode(t.id)}</b><small>${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} · ${t.status==="open"?"Masih terbuka":t.cancelled?"Dibatalkan":"Selesai"}</small></div><span class="amt ${t.credited>0?"in":""}">${t.credited>0?"+"+rp(t.credited):(t.amount_req>0?rp(t.amount_req):"-")}</span></div>`;}).join("");
}
$("amts").addEventListener("click",e=>{const b=e.target.closest(".am"); if(!b) return; amt=+b.dataset.v; renderDepo();});
$("depoBtn").onclick=()=>startDepo(amt);

/* buka tiket (atau lanjutkan yang sudah ada) lalu masuk ke chat */
async function startDepo(n){
  if(!CUR||depoBusy) return;
  depoBusy=true;
  try{
    const {data,error}=await sb.rpc("kn_open_ticket",{p_amount:n||0});
    if(error){ toast("Gagal membuka chat: "+errMsg(error),"error"); return; }
    DEPO.t=data; go("chat");
  } finally { depoBusy=false; }
}

/* batalkan pembayaran: tekan dua kali supaya tidak kepencet */
let depoArm=0, depoCancelBusy=false;
function paintCancelBtns(){
  const show=ticketOpen()&&!(DEPO.t.credited>0);
  if(!show){ clearTimeout(depoArm); depoArm=0; }
  ["depoCancel","chCancel"].forEach(id=>{
    const b=$(id); b.hidden=!show; b.disabled=depoCancelBusy;
    b.classList.toggle("sure",!!depoArm);
    b.textContent=depoArm?"Tekan lagi untuk membatalkan":"Batalkan pembayaran";
  });
}
async function cancelDepo(){
  if(!CUR||!ticketOpen()||depoCancelBusy) return;
  if(!depoArm){
    depoArm=setTimeout(()=>{ depoArm=0; paintCancelBtns(); },4000);
    paintCancelBtns(); toast("Sudah terlanjur transfer? Jangan dibatalkan, kirim bukti transfernya.","warn");
    return;
  }
  clearTimeout(depoArm); depoArm=0; depoCancelBusy=true; paintCancelBtns();
  try{
    const {data,error}=await sb.rpc("kn_cancel_ticket",{p_ticket:DEPO.t.id});
    if(error){ toast("Gagal membatalkan: "+errMsg(error),"error"); await refreshTicket(); return; }
    DEPO.t=data; clearPend(); updateDepoDot(); go("depo");
    toast("Pembayaran dibatalkan. Silakan pilih nominal lagi.","success");
  } finally { depoCancelBusy=false; paintCancelBtns(); }
}
$("depoCancel").onclick=cancelDepo;
$("chCancel").onclick=cancelDepo;

/* ambil tiket terbaru milik pengguna */
async function refreshTicket(){
  if(!CUR) return null;
  const {data}=await sb.from("kn_tickets").select("*").eq("user_id",CUR.id).order("id",{ascending:false}).limit(1).maybeSingle();
  const wasOpen=ticketOpen(), prevId=DEPO.t&&DEPO.t.id;
  DEPO.t=data||null;
  if(wasOpen&&DEPO.t&&DEPO.t.id===prevId&&!ticketOpen()&&!DEPO.t.cancelled&&!isChatOn()) toast("Tiket deposit kamu ditutup oleh admin.","info");
  paintDepoBtn(); updateDepoDot();
  if(isChatOn()) paintChatState();
  return DEPO.t;
}
async function signedUrl(path){
  const c=DEPO.urls[path]; if(c&&c.exp>Date.now()) return c.url;
  const {data,error}=await sb.storage.from("deposit-proofs").createSignedUrl(path,3600);
  if(error||!data) return null;
  DEPO.urls[path]={url:data.signedUrl,exp:Date.now()+3300*1000};
  return data.signedUrl;
}
function paintMsg(m){
  const el=document.createElement("div");
  el.className="msg "+(m.sender==="user"?"me":m.sender==="admin"?"cs":"sys");
  if(m.sender==="admin"){ const w=document.createElement("span"); w.className="who"; w.textContent="CS YONE NOKOS"; el.appendChild(w); }
  if(m.image_path){
    const im=document.createElement("img"); im.alt="Bukti transfer"; im.loading="lazy";
    im.onclick=()=>{ if(im.src) window.open(im.src,"_blank","noopener"); };
    el.appendChild(im);
    signedUrl(m.image_path).then(u=>{ if(u) im.src=u; else im.alt="Foto tidak bisa dimuat"; });
  }
  if(m.body){ const t=document.createElement("span"); t.textContent=m.body; el.appendChild(t); }
  const tm=document.createElement("small"); tm.className="tm2"; tm.textContent=hhmm(new Date(m.created_at)); el.appendChild(tm);
  $("dChat").appendChild(el);
  toEnd();
}
function paintChatState(){
  const t=DEPO.t, open=ticketOpen();
  $("chBadge").textContent=open?"Terbuka":"Ditutup"; $("chBadge").className="badge "+(open?"menunggu":"refund");
  $("chSub").textContent=t?("Tiket "+tcode(t.id)+(t.amount_req>0?" · "+rp(t.amount_req):"")):"";
  paintCancelBtns();
  $("dBar").hidden=!open; $("dClosed").hidden=open; if(!open) clearPend();
}
let readT=0;
function markReadSoon(){
  clearTimeout(readT);
  readT=setTimeout(()=>{
    const t=DEPO.t; if(!t||!CUR) return;
    sb.rpc("kn_mark_read",{p_ticket:t.id}).then(()=>{ if(DEPO.t&&DEPO.t.id===t.id) DEPO.t.unread_user=false; updateDepoDot(); });
  },400);
}
function feedMsg(m,quiet){
  if(DEPO.ids.has(m.id)) return;
  DEPO.ids.add(m.id); DEPO.msgs.push(m); DEPO.lastId=Math.max(DEPO.lastId||0,m.id);
  if(isChatOn()){
    paintMsg(m);
    if(m.sender!=="user"){ if(!quiet) sfx("info"); markReadSoon(); }
  }else if(!quiet&&m.sender!=="user"){
    updateDepoDot();
    if(m.sender==="admin"){ toast("CS membalas chat deposit kamu.","info"); }
    else if(m.body&&!/berhasil ditambahkan|dibatalkan/i.test(m.body)){ toast(m.body,"info"); }
    if(DEPO.t) DEPO.t.unread_user=true;
    updateDepoDot();
  }
}
/* ambil pesan baru dari server (aman dipanggil berulang) */
async function syncMsgs(){
  const t=DEPO.t; if(!t||!CUR) return;
  let quiet=false;
  if(DEPO.msgTicket!==t.id){
    DEPO.msgs=[]; DEPO.ids=new Set(); DEPO.lastId=0; DEPO.msgTicket=t.id; quiet=true;
    if(isChatOn()) $("dChat").innerHTML="";
  }
  let q=sb.from("kn_messages").select("*").eq("ticket_id",t.id).order("id",{ascending:true});
  if(DEPO.lastId) q=q.gt("id",DEPO.lastId);
  const {data,error}=await q; if(error||!data) return;
  data.forEach(m=>feedMsg(m,quiet));
}
async function openChatPage(){
  if(!DEPO.t) await refreshTicket();
  if(!DEPO.t){ go("depo"); return; }
  $("dChat").innerHTML="";
  if(DEPO.msgTicket===DEPO.t.id) DEPO.msgs.forEach(paintMsg);
  paintChatState(); updateDepoDot();
  prepQR();
  await syncMsgs();
  if(DEPO.t&&DEPO.t.unread_user) markReadSoon();
  toEnd();
}
/* foto bukti transfer: dipilih dulu, tampil pratinjau, baru terkirim saat tombol Kirim ditekan */
let pendUrl=null;
function clearPend(){
  DEPO.pend=null;
  if(pendUrl){ try{ URL.revokeObjectURL(pendUrl); }catch(e){} pendUrl=null; }
  $("pendImg").removeAttribute("src"); $("dPend").hidden=true;
}
function setPend(f){
  clearPend(); DEPO.pend=f; pendUrl=URL.createObjectURL(f);
  $("pendImg").src=pendUrl; $("pendName").textContent=f.name||"Foto bukti transfer"; $("dPend").hidden=false;
}
$("pendX").onclick=clearPend;
async function sendPendingPhoto(){
  const f=DEPO.pend; if(!f||DEPO.sending||!ticketOpen()) return;
  const inp=$("dIn"), body=inp.value.trim();
  if(body.length>CHAT_MAX){ toast("Pesan maksimal "+CHAT_MAX+" karakter.","warn"); return; }
  const wait=CHAT_COOL-(Date.now()-DEPO.lastSend);
  if(wait>0){ toast("Tunggu "+Math.ceil(wait/1000)+" detik lagi sebelum kirim foto.","warn"); return; }
  DEPO.sending=true; $("dSend").disabled=true; toast("Mengunggah foto...","info");
  const ext=f.type==="image/png"?"png":f.type==="image/webp"?"webp":"jpg";
  const path=CUR.id+"/"+DEPO.t.id+"/"+Date.now()+"."+ext;
  const up=await sb.storage.from("deposit-proofs").upload(path,f,{contentType:f.type,upsert:false});
  if(up.error){ DEPO.sending=false; $("dSend").disabled=false; toast("Gagal mengunggah foto: "+errMsg(up.error),"error"); return; }
  const {data,error}=await sb.from("kn_messages").insert({ticket_id:DEPO.t.id,sender:"user",sender_id:CUR.id,image_path:path,body:body||null}).select().single();
  DEPO.sending=false; $("dSend").disabled=false;
  if(error){ toast("Foto gagal dikirim: "+errMsg(error),"error"); return; }
  DEPO.lastSend=Date.now(); clearPend(); inp.value="";
  feedMsg(data,true); toast(body?"Foto dan pesan terkirim.":"Bukti transfer terkirim.","success");
}
async function sendDepoMsg(){
  if(DEPO.pend){ return sendPendingPhoto(); }
  const inp=$("dIn"), body=inp.value.trim();
  if(!body||DEPO.sending||!ticketOpen()) return;
  if(body.length>CHAT_MAX){ toast("Pesan maksimal "+CHAT_MAX+" karakter.","warn"); return; }
  const wait=CHAT_COOL-(Date.now()-DEPO.lastSend);
  if(wait>0){ toast("Tunggu "+Math.ceil(wait/1000)+" detik lagi sebelum kirim pesan.","warn"); return; }
  DEPO.sending=true; DEPO.lastSend=Date.now(); inp.value="";
  const {data,error}=await sb.from("kn_messages").insert({ticket_id:DEPO.t.id,sender:"user",sender_id:CUR.id,body}).select().single();
  DEPO.sending=false;
  if(error){ inp.value=body; DEPO.lastSend=0; toast("Pesan gagal terkirim: "+errMsg(error),"error"); return; }
  feedMsg(data,true);
}
$("dSend").onclick=sendDepoMsg;
$("dIn").addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); sendDepoMsg(); } });
$("dAttach").onclick=()=>{ if(ticketOpen()) $("dFile").click(); };
$("dFile").addEventListener("change",e=>{
  const f=e.target.files[0]; e.target.value="";
  if(!f||!ticketOpen()) return;
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)){ toast("Gunakan foto JPG, PNG, atau WEBP.","error"); return; }
  if(f.size>2.5*1024*1024){ toast("Foto maksimal 2,5 MB.","error"); return; }
  setPend(f); toast("Foto dipilih. Boleh tambah pesan, lalu tekan Kirim.","info");
});

/* saldo yang berubah dari sisi server (admin menambah saldo, komisi referral) */
function applyRemoteSaldo(n){
  if(!(n>=0)||n===saldo) return;
  if(Date.now()-localMoneyAt<4000) return;      /* baru saja ada transaksi lokal, tunggu poll berikutnya */
  const diff=n-saldo;
  saldo=n; syncSaldo();
  if(diff>0){ bumpSaldo(); confetti(); toast("Saldo bertambah "+rp(diff),"success"); }
}
/* realtime + poll cadangan setiap 6 detik (jaga-jaga kalau realtime belum aktif) */
let liveCh=null, liveTimer=null, livePolling=false;
function stopLive(){
  clearInterval(liveTimer); liveTimer=null;
  if(liveCh&&sb){ try{ sb.removeChannel(liveCh); }catch(e){} }
  liveCh=null;
}
async function livePoll(){
  if(!CUR||livePolling) return;
  livePolling=true;
  try{
    const {data}=await sb.from("kn_profiles").select("saldo").eq("id",CUR.id).maybeSingle();
    if(data) applyRemoteSaldo(Number(data.saldo));
    await refreshTicket();
    if(DEPO.t&&(ticketOpen()||isChatOn())) await syncMsgs();
  }catch(e){}
  finally{ livePolling=false; }
}
function startLive(){
  stopLive();
  try{
    liveCh=sb.channel("kn-"+CUR.id)
      .on("postgres_changes",{event:"INSERT",schema:"public",table:"kn_messages"},p=>{
        const m=p.new;
        if(DEPO.t&&DEPO.msgTicket===m.ticket_id) feedMsg(m,false); else syncMsgs();
      })
      .on("postgres_changes",{event:"*",schema:"public",table:"kn_tickets"},()=>{ refreshTicket(); })
      .on("postgres_changes",{event:"UPDATE",schema:"public",table:"kn_profiles",filter:"id=eq."+CUR.id},p=>{ applyRemoteSaldo(Number(p.new.saldo)); })
      .subscribe();
  }catch(e){}
  liveTimer=setInterval(livePoll,6000);
  livePoll();
}

/* pola 24 jam (data contoh) */
const dist=[18,10,6,4,3,5,14,28,40,46,38,32,36,42,40,34,38,48,62,70,64,52,36,26];
$("bars").innerHTML=dist.map((v,i)=>`<i class="${v>=60?'hot':''}" style="height:${v}%" title="${String(i).padStart(2,'0')}:00"></i>`).join("");

/* ---------- riwayat transaksi ---------- */
const MON=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const TRX=[];
async function loadTrx(){
  if(!CUR) return;
  const {data}=await sb.from("kn_transactions").select("type,title,amount,created_at").eq("user_id",CUR.id).order("id",{ascending:false}).limit(200);
  if(!data) return;
  TRX.length=0;
  data.slice().reverse().forEach(r=>{ const d=new Date(r.created_at); TRX.push({type:r.type,title:r.title,amt:Number(r.amount),time:hhmm(d),date:d}); });
}
let trxF="all";
function renderTrx(){
  const inn=TRX.filter(t=>t.amt>0).reduce((a,t)=>a+t.amt,0), out=-TRX.filter(t=>t.amt<0).reduce((a,t)=>a+t.amt,0);
  $("trxIn").textContent=rp(inn); $("trxOut").textContent=rp(out);
  const l=TRX.slice().reverse().filter(t=>trxF==="all"||(trxF==="masuk"?t.amt>0:t.amt<0));
  $("trxList").innerHTML=l.length?l.map(t=>{const d=t.date;
    return `<div class="trx"><div><b>${esc(t.title)}</b><small>${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()} · ${t.time} WIB</small></div><span class="amt ${t.amt>0?"in":"out"}">${t.amt>0?"+":"-"}${rp(Math.abs(t.amt))}</span></div>`;}).join(""):`<div class="empty">Belum ada transaksi.</div>`;
}
$("trxTabs").addEventListener("click",e=>{
  const b=e.target.closest(".tab"); if(!b) return;
  document.querySelectorAll("#trxTabs .tab").forEach(t=>t.classList.toggle("on",t===b));
  trxF=b.dataset.f; renderTrx();
});

/* ---------- WhatsApp nomor luar ---------- */
let lc=0, ls=0;
function genLN(c){
  const st=c.st[Math.floor(Math.random()*c.st.length)];
  const len=c.min+Math.floor(Math.random()*(c.max-c.min+1));
  let d=st; while(d.length<len) d+=Math.floor(Math.random()*10);
  return "+"+c.cc+" "+d;
}
function renderLN(){
  const c=LN[lc];
  $("lnIcon").innerHTML=LN_IC;
  $("lnCtry").innerHTML=LN.map((x,i)=>`<button class="ct ${i===lc?"on":""}" data-i="${i}"><b>${x.n}</b><small>+${x.cc} · mulai ${rp(lnPrice(x,0))}</small></button>`).join("");
  $("lnSrv").innerHTML=LN_TIER.map((t,k)=>`<button class="pk ${k===ls?"on":""}" data-i="${k}"><span><b>Server ${k+1}</b><ul><li>${t}</li><li>Nomor ${c.n} (+${c.cc})</li></ul></span><span class="price">${rp(lnPrice(c,k))}</span></button>`).join("");
  $("lnTotal").textContent=rp(lnPrice(c,ls));
  $("lnSaldo").textContent=rp(saldo);
  renderLNOrders();
}
function renderLNOrders(){
  const l=ORDERS.filter(o=>o.svc.startsWith("WhatsApp ")&&!o.svc.includes("Centang")&&LN.some(c=>o.svc.includes(c.n))).reverse().slice(0,3);
  $("lnOrders").innerHTML=l.map(ordHTML).join("");
  $("lnOrdersTtl").hidden=!l.length;
}
$("lnCtry").addEventListener("click",e=>{const b=e.target.closest(".ct"); if(!b) return; lc=+b.dataset.i; renderLN();});
$("lnSrv").addEventListener("click",e=>{const b=e.target.closest(".pk"); if(!b) return; ls=+b.dataset.i; renderLN();});
$("lnBuy").onclick=async()=>{
  if(buyBusy) return;
  const c=LN[lc], p=lnPrice(c,ls);
  if(saldo<p){ toast("Saldo kurang "+rp(p-saldo)+". Isi saldo dulu ya."); return; }
  const num=genLN(c);
  buyBusy=true;
  try{
    const o=await placeOrder("WhatsApp "+c.n+" Server "+(ls+1),num,p);
    if(o){ renderLN(); toast("Nomor "+num+" dipesan. Menunggu kode OTP."); }
  } finally { buyBusy=false; }
};

/* ---------- pengaturan ---------- */
const SET={notif:true,autoCopy:false};
const DEF_NAME="Pengguna YONE NOKOS";
let dispName=DEF_NAME;
function paintSw(){ [["swNotif","notif"],["swCopy","autoCopy"]].forEach(([id,k])=>{const b=$(id); b.classList.toggle("on",SET[k]); b.setAttribute("aria-checked",String(SET[k]));}); }
function renderSet(){ paintSw(); $("setName").value=dispName; }
$("swNotif").onclick=()=>{ SET.notif=!SET.notif; paintSw(); toast(SET.notif?"Pemberitahuan kode aktif":"Pemberitahuan kode dimatikan"); };
$("swCopy").onclick=()=>{ SET.autoCopy=!SET.autoCopy; paintSw(); toast(SET.autoCopy?"Kode akan disalin otomatis":"Salin otomatis dimatikan"); };
$("saveName").onclick=async()=>{
  const v=$("setName").value.trim().slice(0,24);
  const nm=v||(CUR?CUR.name:DEF_NAME);
  if(CUR){
    const {error}=await sb.from("kn_profiles").update({name:nm}).eq("id",CUR.id);
    if(error){ toast("Gagal menyimpan nama: "+errMsg(error),"error"); return; }
    CUR.name=nm;
  }
  dispName=nm; $("meName").textContent=nm; $("homeHello").textContent="Halo, "+nm;
  toast("Nama disimpan");
};
let clr=0;
$("clearHist").onclick=async()=>{
  const lab=$("clearHist").firstElementChild;
  if(!clr){ lab.textContent="Tekan lagi untuk menghapus"; clr=setTimeout(()=>{clr=0;lab.textContent="Hapus riwayat pesanan";},4000); return; }
  clearTimeout(clr); clr=0; lab.textContent="Hapus riwayat pesanan";
  const {error}=await sb.rpc("kn_clear_orders");
  if(error){ toast("Gagal menghapus: "+errMsg(error),"error"); return; }
  const keep=ORDERS.filter(o=>o.st==="menunggu"), n=ORDERS.length-keep.length;
  ORDERS.length=0; keep.forEach(o=>ORDERS.push(o));
  afterOrderChange();
  toast(n+" pesanan dihapus. Yang masih menunggu kode tetap disimpan.");
};

/* ---------- bantuan: asisten otomatis ---------- */
const lnMsg=c=>c
  ?"WhatsApp nomor luar "+c.n+" (+"+c.cc+"):\n"+LN_TIER.map((t,k)=>"• Server "+(k+1)+": "+rp(lnPrice(c,k))).join("\n")+"\n\nServer lebih tinggi lebih mahal dan lebih diprioritaskan."
  :"WhatsApp nomor luar, Server 1 sampai 4 (termurah sampai termahal per negara):\n"+LN.map(c=>"• "+c.n+": "+rp(lnPrice(c,0))+" sampai "+rp(lnPrice(c,3))).join("\n")+"\n\nSebut nama negaranya kalau mau lihat harga tiap server.";
const biruMsg=c=>c
  ?(c.pk?"Centang biru "+c.n+":\n"+c.pk.map(x=>"• "+x.n+": "+rp(x.p)).join("\n"):"Centang biru "+c.n+": "+rp(c.p)+" untuk 1 nomor.")
  :"Centang biru Indonesia:\n"+PAKET.map(x=>"• "+x.n+": "+rp(x.p)).join("\n")+"\n\nLuar negeri:\n"+COUNTRIES.filter(c=>c.cc!=="62").map(c=>"• "+c.n+": "+(c.pk?rp(c.p)+" sampai "+rp(c.pk[c.pk.length-1].p):rp(c.p))).join("\n");
function priceMsgs(){
  return [
    "Harga nomor Indonesia (server 1):\n"+SERVICES.filter(s=>!s.from).map(s=>"• "+s.n+": "+rp(s.p)).join("\n"),
    "WhatsApp Indonesia punya Server 1 sampai 6:\n"+WA_SERVERS.map((p,i)=>"• Server "+(i+1)+": "+rp(p)).join("\n"),
    lnMsg(null),
    biruMsg(null)
  ];
}
function replyKode(){
  const pend=ORDERS.filter(o=>o.st==="menunggu"), last=ORDERS[ORDERS.length-1], ref=ORDERS.filter(o=>o.st==="refund").pop();
  if(pend.length) return ["Kamu punya "+pend.length+" pesanan yang masih menunggu kode:\n"+pend.map(o=>"• "+o.svc+" ("+o.num+"), sisa waktu "+fmtLeft(o)).join("\n"),
    "Yang bisa kamu lakukan:\n1. Pastikan di aplikasinya kamu sudah menekan kirim kode ke nomor itu.\n2. Jangan minta kode berulang kali, aplikasi bisa menahan pengiriman.\n3. Tunggu sampai hitung mundur habis. Kalau tetap tidak masuk dalam 183 detik, saldo dikembalikan otomatis.\n\nUntuk pesanan berikutnya, server yang lebih tinggi biasanya lebih cepat."];
  if(ref) return "Pesanan "+ref.svc+" sudah di-refund otomatis sebesar "+rp(ref.price)+" karena kode tidak masuk dalam 183 detik. Saldo sudah kembali, kamu bisa pesan lagi dan coba server lain.";
  if(last&&last.st==="sukses") return "Pesanan terakhirmu ("+last.svc+") sudah berhasil. Kodenya "+last.code+" dan bisa dilihat juga di menu Riwayat.";
  return "Aku belum menemukan pesanan di akunmu. Beli nomor dulu di menu Beli, nanti kodenya muncul di Riwayat. Kalau sudah beli tapi tidak terlihat, sebutkan layanan yang kamu beli.";
}
const replyRefund=()=>{
  const n=ORDERS.filter(o=>o.st==="refund").length;
  return "Kalau kode tidak masuk dalam 183 detik sejak pesan, saldo dikembalikan otomatis dan statusnya jadi \"Dana dikembalikan\". Cek di menu Riwayat dan Riwayat transaksi."+(n?"\n\nSaat ini ada "+n+" pesananmu yang sudah di-refund.":"");
};
const replyRef=()=>CUR?"Kode referralmu: "+CUR.refCode+"\nLink: "+refURL()+"\n\nBagikan link itu ke teman. Setiap teman yang mendaftar lewat link atau kodemu dan melakukan deposit, kamu otomatis dapat komisi 5% dari nominal deposit-nya, langsung masuk ke saldo.\n\nSejauh ini: "+(CUR.friends||[]).length+" teman diundang, total komisi "+rp(CUR.refEarn||0)+".":"Masuk dulu untuk melihat kode referralmu.";
const replyDepo=()=>"Deposit lewat chat ke CS. Buka menu Deposit, pilih nominal, lalu tekan Chat CS untuk deposit. Bayar lewat QRIS di chat, kirim foto bukti transfer, dan admin akan menambahkan saldomu setelah pembayaran dicek. Saldo kamu sekarang "+rp(saldo)+"."
const replyServer=()=>"Server menentukan harga dan prioritas nomor. WhatsApp Indonesia punya Server 1 sampai 6, WhatsApp nomor luar punya Server 1 sampai 4. Server 1 paling hemat, server paling tinggi paling mahal dan paling diprioritaskan. Kalau kode lama masuk di server rendah, coba server yang lebih tinggi.";
function botReply(t){
  const q=" "+t.toLowerCase()+" ";
  const has=(...w)=>w.some(x=>q.includes(x));
  const priceW=has("harga","berapa","tarif","biaya","price","daftar","list","murah","mahal");
  if(has("referral","referal","refferal","undang","ajak teman","komisi")) return replyRef();
  if((has("kode","otp","sms","pesanan"," order ","nomor saya")&&has("belum","tidak","gak","nggak"," tak ","lama","lambat","kenapa","kok","cek","gagal","masuk","muncul","nunggu","menunggu"))&&!has("harga","tarif")) return replyKode();
  if(has("refund","dikembalikan","uang kembali","saldo kembali")) return replyRefund();
  if(has("saldo")&&has("berapa","sisa","cek","punya")) return "Saldo kamu sekarang "+rp(saldo)+".";
  const cn=LN.find(c=>q.includes(c.n.toLowerCase()));
  const sv=SERVICES.find(s=>!s.from&&(s.n.toLowerCase().split(" / ").filter(p=>p.length>2).some(p=>new RegExp("\\b"+p+"\\b").test(q))||(s.n==="WhatsApp"&&has(" wa "))));
  if(has("centang","biru")){ const bc=COUNTRIES.find(c=>c.cc!=="62"&&q.includes(c.n.toLowerCase())); return [biruMsg(bc)]; }
  if(has("luar negeri","luar negri","nomor luar","internasional","negara lain")||(cn&&(sv||priceW))) return [lnMsg(cn)];
  if(has("server")&&!priceW) return replyServer();
  if(priceW||sv){
    if(sv&&!has("semua","seluruh")){
      if(sv.n==="WhatsApp") return ["Harga WhatsApp Indonesia:\n"+WA_SERVERS.map((p,i)=>"• Server "+(i+1)+": "+rp(p)).join("\n"),"Butuh nomor negara lain? Tanya \"harga WhatsApp luar negeri\"."];
      return "Harga "+sv.n+": "+rp(sv.p)+" (Server 1).";
    }
    return priceMsgs();
  }
  if(has("deposit","isi saldo","top up","topup","qris","bayar","pembayaran","saldo")) return replyDepo();
  if(has("halo","hallo","hai ","hi ","selamat","assalam","permisi")) return "Halo! Ada yang bisa kubantu? Aku bisa cek pesananmu, jelaskan harga, saldo, refund, dan kode referral.";
  return "Maaf, aku belum paham pertanyaanmu. Aku bisa bantu soal:\n• Kode OTP belum masuk\n• Harga semua layanan dan WhatsApp luar negeri\n• Saldo, deposit QRIS, dan refund\n• Server dan kode referral\n\nCoba tulis ulang dengan kata kunci itu ya.";
}
const chat=$("chat");
function addMsg(who,txt){ const d=document.createElement("div"); d.className="msg "+who; d.textContent=txt; chat.appendChild(d); return d; }
const toEnd=()=>window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"});
let botQ=Promise.resolve();
function botSay(list){
  [].concat(list).forEach(txt=>{
    botQ=botQ.then(()=>new Promise(res=>{
      const el=addMsg("bot","...."); el.classList.add("typing"); toEnd();
      setTimeout(()=>{ el.classList.remove("typing"); el.textContent=txt; toEnd(); res(); },450+Math.min(900,txt.length*3));
    }));
  });
}
function sendChat(t){ t=t.trim(); if(!t) return; addMsg("me",t); toEnd(); botSay(botReply(t)); }
let helpInit=false;
function initHelp(){
  if(helpInit) return; helpInit=true;
  botSay(["Halo! Aku asisten otomatis YONE NOKOS. Aku bisa cek pesananmu dan menjelaskan harga, saldo, refund, dan kode referral.","Pilih topik di bawah atau ketik pertanyaanmu."]);
}
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip2"); if(b) sendChat(b.dataset.q);});
$("chatSend").onclick=()=>{ sendChat($("chatIn").value); $("chatIn").value=""; };
$("chatIn").addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); sendChat($("chatIn").value); $("chatIn").value=""; } });

/* ---------- akun: masuk, daftar, keluar, komisi referral ---------- */
/* Data akun disimpan di browser (localStorage). Jika tidak tersedia, dipakai memori sementara. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const COMM=0.05;
let CUR=null, pendingRef="", authBusy=false;
function persist(){}   /* data tersimpan di Supabase; dibiarkan kosong agar pemanggil lama tetap jalan */
const profileToCUR=p=>({id:p.id,email:p.email,name:p.name,refCode:p.ref_code,referredBy:p.referred_by||"",friends:[],refEarn:Number(p.ref_earn||0)});
async function loadRefs(){
  if(!CUR) return;
  const {data}=await sb.rpc("kn_my_referrals");
  CUR.friends=(data||[]).map(r=>({name:r.name,earn:Number(r.earn||0),joined:r.joined}));
  const {data:p}=await sb.from("kn_profiles").select("ref_earn").eq("id",CUR.id).maybeSingle();
  if(p) CUR.refEarn=Number(p.ref_earn||0);
  renderRef();
}

/* ----- referral ----- */
function refURL(){ return location.href.split("#")[0].split("?")[0]+"?ref="+CUR.refCode; }
function renderRef(){
  if(!CUR) return;
  const fr=CUR.friends||[];
  $("refCode").textContent=CUR.refCode; $("refLink").textContent=refURL();
  $("refCount").textContent=fr.length; $("refEarn").textContent=rp(CUR.refEarn||0);
  $("refFriendsWrap").hidden=!fr.length;
  $("refFriends").innerHTML=fr.slice().reverse().map(f=>`<div class="rf"><span>${esc(f.name)}</span><b>${rp(f.earn||0)}</b></div>`).join("");
  $("refUseBox").hidden=!!CUR.referredBy;
  $("refBy").hidden=!CUR.referredBy;
  $("refBy").textContent=CUR.referredBy?"Kamu diundang dengan kode "+CUR.referredBy+". Setiap deposit kamu memberi komisi 5% untuk pengundang.":"";
}
function copyText(v,ok){ (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast(ok),()=>toast(v)); }
$("copyLink").onclick=()=>{ if(CUR) copyText(refURL(),"Link referral disalin"); };
$("shareLink").onclick=()=>{
  if(!CUR) return; const u=refURL();
  if(navigator.share) navigator.share({title:"YONE NOKOS",text:"Daftar di YONE NOKOS pakai kode "+CUR.refCode,url:u}).catch(()=>{});
  else copyText(u,"Link referral disalin");
};
$("useRef").onclick=async()=>{
  if(!CUR) return;
  const v=$("refIn").value.trim().toUpperCase(), h=$("refHint");
  const say=(t,c)=>{h.textContent=t;h.className="hint "+c;};
  if(CUR.referredBy) return say("Akun ini sudah memakai kode referral.","bad");
  if(!/^PING-[A-Z0-9]{4}$/.test(v)) return say("Format kode belum sesuai. Contoh: PING-7K2X","bad");
  if(v===CUR.refCode) return say("Kode milikmu sendiri tidak bisa dipakai.","bad");
  const {error}=await sb.rpc("kn_apply_ref_code",{p_code:v});
  if(error) return say(errMsg(error),"bad");
  CUR.referredBy=v; $("refIn").value=""; say("","ok"); renderRef();
  toast("Kode referral dipasang. Deposit kamu kini memberi komisi 5% untuk pengundang.");
};

/* ----- tampilan masuk / daftar ----- */
function setMode(m){
  $("authTabs").classList.toggle("reg",m==="reg");
  document.querySelectorAll("#authTabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
  $("fLogin").classList.toggle("on",m==="login"); $("fReg").classList.toggle("on",m==="reg");
  $("authSub").textContent=m==="login"?"Masuk untuk lanjut ke dashboard":"Buat akun baru dan mulai berburu OTP";
  $("lErr").textContent=""; $("rErr").textContent="";
}
function showAuth(m){ document.body.classList.remove("in"); $("auth").classList.remove("gone","leave"); setMode(m||"login"); }
function authFail(id,msg){
  $(id).textContent=msg;
  const c=$("authCard"); c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake");
}
$("auth").addEventListener("click",e=>{
  const m=e.target.closest("[data-m]"); if(m) setMode(m.dataset.m);
  const ey=e.target.closest("[data-eye]");
  if(ey){ const i=$(ey.dataset.eye); i.type=i.type==="password"?"text":"password"; ey.classList.toggle("on",i.type==="text"); }
});
$("rPass").addEventListener("input",()=>{
  const p=$("rPass").value; let sc=0;
  if(p.length>=6) sc++; if(p.length>=9) sc++; if(/[A-Z]/.test(p)&&/[a-z]/.test(p)) sc++; if(/\d/.test(p)&&/[^A-Za-z0-9]/.test(p)) sc++;
  const i=$("meterI"); i.style.width=(p?Math.max(12,sc*25):0)+"%"; i.style.background=["#ff6b8a","#ff6b8a","#ffd60a","#4ee59a","#4ee59a"][sc];
});
["lEmail","lPass"].forEach(id=>$(id).addEventListener("keydown",e=>{ if(e.key==="Enter") doLogin(); }));
["rName","rEmail","rPass","rRef"].forEach(id=>$(id).addEventListener("keydown",e=>{ if(e.key==="Enter") doRegister(); }));
$("lBtn").onclick=()=>doLogin();
$("rBtn").onclick=()=>doRegister();

async function authSuccess(p,msg){
  $("okTxt").textContent=msg+", "+p.name;
  $("authOk").classList.add("show");
  await sleep(1200);
  await enter(p);
  $("auth").classList.add("leave");
  await sleep(540);
  $("auth").classList.add("gone"); $("auth").classList.remove("leave"); $("authOk").classList.remove("show");
  $("lPass").value=""; $("rPass").value=""; $("meterI").style.width="0%";
}
async function fetchProfile(uid){
  const {data,error}=await sb.from("kn_profiles").select("*").eq("id",uid).maybeSingle();
  return error?null:data;
}
async function doLogin(){
  if(authBusy) return;
  const email=$("lEmail").value.trim().toLowerCase(), pass=$("lPass").value;
  $("lErr").textContent="";
  if(!sb) return authFail("lErr","Aplikasi belum terhubung ke Supabase. Isi config.js dulu.");
  if(!/^\S+@\S+\.\S+$/.test(email)) return authFail("lErr","Masukkan email yang benar.");
  if(!pass) return authFail("lErr","Kata sandi belum diisi.");
  authBusy=true; $("lBtn").classList.add("load");
  try{
    const {data,error}=await sb.auth.signInWithPassword({email,password:pass});
    if(error) return authFail("lErr",/confirm/i.test(error.message)?"Email belum dikonfirmasi. Cek kotak masuk emailmu.":"Email atau kata sandi salah.");
    const p=await fetchProfile(data.user.id);
    if(!p){ await sb.auth.signOut(); return authFail("lErr","Profil akun tidak ditemukan. Hubungi admin."); }
    await authSuccess(p,"Selamat datang kembali");
  }catch(e){ authFail("lErr","Tidak bisa terhubung ke server. Coba lagi."); }
  finally{ authBusy=false; $("lBtn").classList.remove("load"); }
}
async function doRegister(){
  if(authBusy) return;
  const name=$("rName").value.trim(), email=$("rEmail").value.trim().toLowerCase(), pass=$("rPass").value, ref=$("rRef").value.trim().toUpperCase();
  $("rErr").textContent="";
  if(!sb) return authFail("rErr","Aplikasi belum terhubung ke Supabase. Isi config.js dulu.");
  if(name.length<2) return authFail("rErr","Nama minimal 2 karakter.");
  if(!/^\S+@\S+\.\S+$/.test(email)) return authFail("rErr","Masukkan email yang benar.");
  if(pass.length<6) return authFail("rErr","Kata sandi minimal 6 karakter.");
  if(ref&&!/^PING-[A-Z0-9]{4}$/.test(ref)) return authFail("rErr","Format kode referral belum sesuai. Contoh: PING-7K2X");
  authBusy=true; $("rBtn").classList.add("load");
  try{
    if(ref){
      const {data:ok}=await sb.rpc("kn_check_ref_code",{p_code:ref});
      if(!ok) return authFail("rErr","Kode referral tidak ditemukan.");
    }
    const {data,error}=await sb.auth.signUp({email,password:pass,options:{data:{name,ref},emailRedirectTo:location.origin+"/"}});
    if(error) return authFail("rErr",/registered|already/i.test(error.message)?"Email ini sudah terdaftar. Silakan masuk.":errMsg(error));
    if(data.user&&data.user.identities&&data.user.identities.length===0) return authFail("rErr","Email ini sudah terdaftar. Silakan masuk.");
    if(!data.session){   /* konfirmasi email di Supabase masih aktif */
      $("lEmail").value=email; setMode("login");
      toast("Akun dibuat. Cek emailmu untuk konfirmasi, lalu masuk.","info"); return;
    }
    const p=await fetchProfile(data.user.id);
    if(!p) return authFail("rErr","Akun dibuat tapi profil belum siap. Coba masuk lagi.");
    await authSuccess(p,"Akun berhasil dibuat");
  }catch(e){ authFail("rErr","Tidak bisa terhubung ke server. Coba lagi."); }
  finally{ authBusy=false; $("rBtn").classList.remove("load"); }
}

/* ----- masuk ke dashboard / keluar ----- */
async function enter(p){
  CUR=profileToCUR(p); saldo=Number(p.saldo||0);
  ORDERS.length=0; TRX.length=0; resetDepo();
  dispName=CUR.name; $("meName").textContent=CUR.name; $("homeHello").textContent="Halo, "+CUR.name;
  $("adminLink").hidden=!p.is_admin;
  syncSaldo();
  try{
    const st=await sb.rpc("kn_settle_orders");
    if(st.data&&st.data.saldo!=null){ saldo=Number(st.data.saldo); syncSaldo(); if(st.data.settled) toast(st.data.settled+" pesanan yang kedaluwarsa dikembalikan ke saldo.","success"); }
    const {data:od}=await sb.from("kn_orders").select("*").eq("user_id",CUR.id).order("id",{ascending:false}).limit(100);
    (od||[]).slice().reverse().forEach(r=>ORDERS.push(mapOrder(r)));
  }catch(e){}
  renderRef(); renderMsgs(); renderBiruOrders(); renderLNOrders();
  document.body.classList.add("in");
  go("home");
  loadRefs(); startLive();
}
async function logout(){
  stopLive(); CUR=null;
  try{ if(sb) await sb.auth.signOut(); }catch(e){}
  ORDERS.length=0; TRX.length=0; saldo=0; oid=0; resetDepo();
  chat.innerHTML=""; helpInit=false; botQ=Promise.resolve();
  closeSheet(); syncSaldo();
  $("lEmail").value=""; $("lPass").value=""; $("lBtn").classList.remove("load"); $("rBtn").classList.remove("load");
  showAuth("login");
}
$("logoutBtn").onclick=logout;
async function boot(){
  try{ const q=(new URLSearchParams(location.search).get("ref")||"").trim().toUpperCase(); if(/^PING-[A-Z0-9]{4}$/.test(q)) pendingRef=q; }catch(e){}
  if(!sb||/ISI-/.test(KN.SUPABASE_URL||"")){
    showAuth("login");
    $("lErr").textContent="Isi SUPABASE_URL dan SUPABASE_ANON_KEY di file config.js dulu.";
    return;
  }
  sb.auth.onAuthStateChange(ev=>{ if(ev==="SIGNED_OUT"&&CUR) logout(); });
  $("qrImg").src=KN.QRIS_IMG||"qris.jpg";
  $("ketImg").src=KN.KET_IMG||"ket.jpg";
  let sess=null;
  try{ const r=await sb.auth.getSession(); sess=r.data&&r.data.session; }catch(e){}
  if(sess){
    $("auth").classList.add("gone");
    const p=await fetchProfile(sess.user.id);
    if(p){ await enter(p); return; }
    $("auth").classList.remove("gone");     /* offline atau profil belum ada: tampilkan login, sesi tetap tersimpan */
  }
  if(pendingRef){ $("rRef").value=pendingRef; $("refBanner").textContent="Kamu diundang dengan kode "+pendingRef; $("refBanner").hidden=false; showAuth("reg"); }
  else showAuth("login");
}

/* ---------- suara (WebAudio, aktif otomatis setelah sentuhan pertama) ---------- */
let AC=null;
function audioCtx(){
  try{ if(!AC) AC=new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==="suspended") AC.resume(); }catch(e){}
  return AC;
}
["pointerdown","touchstart","keydown","click"].forEach(ev=>window.addEventListener(ev,audioCtx,{passive:true}));
function beep(f,t0,d,type,vol){
  const a=audioCtx(); if(!a) return;
  const o=a.createOscillator(), g=a.createGain(), s=a.currentTime+t0;
  o.type=type||"sine"; o.frequency.value=f;
  g.gain.setValueAtTime(.0001,s); g.gain.exponentialRampToValueAtTime(vol||.16,s+.015); g.gain.exponentialRampToValueAtTime(.0001,s+d);
  o.connect(g); g.connect(a.destination); o.start(s); o.stop(s+d+.05);
}
const SFX={
  success:()=>[523,659,784,1047].forEach((f,i)=>beep(f,i*.09,.3,"triangle",.18)),
  error:()=>{ beep(240,0,.18,"square",.09); beep(170,.17,.3,"square",.09); },
  warn:()=>{ beep(470,0,.16,"triangle",.16); beep(350,.15,.24,"triangle",.16); },
  info:()=>{ beep(880,0,.12,"sine",.15); beep(1175,.09,.18,"sine",.12); },
  open:()=>{ beep(600,0,.08,"sine",.12); beep(900,.07,.14,"sine",.12); },
  tick:()=>beep(1250,0,.05,"sine",.07),
  buyer:()=>{ beep(392,0,.12,"sine",.30); beep(1568,.04,.1,"square",.12); beep(2093,.11,.5,"triangle",.30); beep(2637,.2,.45,"sine",.22); beep(3136,.3,.4,"sine",.15); },
  depo:()=>{ beep(784,0,.12,"triangle",.32); beep(988,.1,.12,"triangle",.32); beep(1319,.2,.14,"triangle",.34); beep(1760,.32,.22,"square",.12); beep(2637,.34,.6,"sine",.30); beep(3520,.46,.45,"sine",.16); }
};
function sfx(n){ try{ SFX[n]&&SFX[n](); }catch(e){} }

/* ---------- notifikasi ---------- */
let tt;
function toastType(m){
  if(/kurang|habis|gagal|salah/i.test(m)) return "error";
  if(/tidak masuk|batal|dimatikan/i.test(m)) return "warn";
  if(/disalin|disimpan|dipesan|dipasang|dipasang|masuk|bertambah|berhasil|aktif|dikembalikan|dihapus/i.test(m)) return "success";
  return "info";
}
function toast(msg,type){
  type=type||toastType(msg);
  const t=$("toast"), ic={success:"✓",error:"✕",warn:"!",info:"i"}[type];
  clearTimeout(tt);
  t.classList.remove("show"); void t.offsetWidth;
  t.className="toast t-"+type;
  t.innerHTML="";
  const i=document.createElement("div"); i.className="ti"; i.textContent=ic;
  const m=document.createElement("div"); m.className="tm"; m.textContent=msg;
  const b=document.createElement("div"); b.className="tb";
  const dur=Math.min(5200,2600+msg.length*35);
  t.style.setProperty("--td",dur+"ms");
  t.append(i,m,b);
  requestAnimationFrame(()=>t.classList.add("show"));
  sfx(type);
  if(navigator.vibrate) try{ navigator.vibrate(type==="error"?[60,40,60]:25); }catch(e){}
  tt=setTimeout(()=>t.classList.remove("show"),dur);
}

/* ---------- efek saldo masuk ---------- */
function confetti(){
  const cols=["#16a34a","#2ecc71","#2ecc71","#ffb020","#ff4d5e","#fff"];
  for(let i=0;i<44;i++){
    const c=document.createElement("i"); c.className="cf";
    const ang=Math.random()*Math.PI*2, d=120+Math.random()*190;
    c.style.cssText="background:"+cols[i%cols.length]+";--dx:"+Math.cos(ang)*d+"px;--dy:"+(Math.sin(ang)*d-60)+"px;--r:"+(Math.random()*720-360)+"deg;animation-delay:"+Math.random()*.15+"s";
    document.body.appendChild(c); setTimeout(()=>c.remove(),1600);
  }
}
function bumpSaldo(){ ["saldo","homeSaldo","depoSaldo"].forEach(id=>{ const e=$(id); if(e){ e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); } }); }

/* ---------- unduh gambar QR (otomatis tersimpan di perangkat) ---------- */
$("ketImg").onerror=()=>{ $("ketCard").style.display="none"; };
$("qrImg").onerror=()=>{ $("qrImg").style.display="none"; $("qrErr").style.display="block"; };
let qrBlob=null, qrLoading=null;
function qrUrl(){ const i=$("qrImg"); return i.currentSrc||i.src; }
function qrFromFetch(url){
  return fetch(url,{mode:"cors",cache:"reload",referrerPolicy:"no-referrer"})
    .then(r=>r.ok?r.blob():null).catch(()=>null);
}
function qrFromCanvas(url){
  return new Promise(res=>{
    const im=new Image(); im.crossOrigin="anonymous"; im.referrerPolicy="no-referrer";
    im.onload=()=>{
      try{
        const c=document.createElement("canvas"); c.width=im.naturalWidth; c.height=im.naturalHeight;
        c.getContext("2d").drawImage(im,0,0);
        c.toBlob(b=>res(b),"image/jpeg",.95);
      }catch(e){ res(null); }
    };
    im.onerror=()=>res(null);
    im.src=url+(url.indexOf("?")>-1?"&":"?")+"dl="+Date.now();
  });
}
/* siapkan gambar di latar belakang begitu chat dibuka, supaya tombol unduh langsung jalan */
function prepQR(){
  if(qrBlob) return Promise.resolve(qrBlob);
  if(qrLoading) return qrLoading;
  const url=qrUrl(); if(!url) return Promise.resolve(null);
  qrLoading=(async()=>{
    let b=await qrFromFetch(url);
    if(!b) b=await qrFromCanvas(url);
    qrBlob=b||null; qrLoading=null; return qrBlob;
  })();
  return qrLoading;
}
function saveBlob(b,name){
  const u=URL.createObjectURL(b), a=document.createElement("a");
  a.href=u; a.download=name; a.style.display="none";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),8000);
}
$("qrDl").onclick=async()=>{
  const btn=$("qrDl"), img=$("qrImg"), url=qrUrl();
  if(!url||img.style.display==="none"){ toast("Gambar belum bisa diunduh.","error"); return; }
  const name="QRIS-YONE-NOKOS.jpg";
  btn.disabled=true;
  try{
    const b=qrBlob||await prepQR();
    if(b){
      saveBlob(b,name);
      toast("Gambar QR diunduh ke perangkat.","success");
    }else{
      /* host gambar menolak diambil lewat script (tanpa izin CORS): coba unduh langsung */
      const a=document.createElement("a");
      a.href=url; a.download=name; a.target="_blank"; a.rel="noopener"; a.style.display="none";
      document.body.appendChild(a); a.click(); a.remove();
      toast("Jika tidak terunduh, tahan lama gambar lalu pilih Simpan.","info");
    }
  }catch(e){
    toast("Gagal mengunduh gambar.","error");
  }
  btn.disabled=false;
};

/* ---------- notifikasi pembeli (real time, muncul tiap 10-17 detik) ---------- */
const BUYER_FEED=true;
const BNAMES=["dava","dani","rina","budi","siti","andi","putra","wulan","fajar","nanda","rizky","dewi","agus","yoga","lina","bayu","citra","hendra","reza","indah","tegar","mira","galih","salsa"];
const BPRE=["811","812","813","821","822","851","852","853","857","858","877","878","881","895","896"];
const BFLAG={"62":"🇮🇩","60":"🇲🇾","65":"🇸🇬","66":"🇹🇭","63":"🇵🇭","84":"🇻🇳","91":"🇮🇳","81":"🇯🇵","82":"🇰🇷","966":"🇸🇦","31":"🇳🇱","61":"🇦🇺","49":"🇩🇪","44":"🇬🇧","1":"🇺🇸","55":"🇧🇷"};
const bpick=a=>a[Math.floor(Math.random()*a.length)];
const bdig=n=>Array.from({length:n},()=>Math.floor(Math.random()*10)).join("");
function maskName(){ const n=bpick(BNAMES); return n.slice(0,2)+"**"+n.slice(-1); }
const BDEPO=[10000,15000,20000,25000,30000,50000,75000,100000,150000,200000,250000,300000,500000];
function buyerEvent(){
  if(Math.random()<.28) return {name:maskName(),deposit:bpick(BDEPO)};
  const r=Math.random(); let svc,cc;
  if(r<.5){ svc="WhatsApp"; cc="62"; }
  else if(r<.8){
    svc="WhatsApp Centang Biru";
    const c=Math.random()<.35?COUNTRIES.find(x=>x.cc==="55"):bpick(COUNTRIES);
    cc=c.cc;
  } else {
    const o=SERVICES.filter(x=>!x.from&&x.n!=="WhatsApp"); svc=bpick(o).n; cc="62";
  }
  let num;
  if(cc==="62") num="62"+bpick(BPRE)+"*****"+bdig(2);
  else if(cc==="55") num="55"+bpick(["11","21","31","41","51","61","71","81","85"])+"9*****"+bdig(2);
  else num=cc+bdig(2)+"*****"+bdig(2);
  return {name:maskName(),svc,flag:BFLAG[cc]||"🌐",num};
}
let buyerT, buyerHide;
function showBuyer(){
  const el=$("buyer"), e=buyerEvent();
  el.innerHTML="";
  const av=document.createElement("div"); av.className="bav"; av.textContent=e.deposit?"💰":e.name[0].toUpperCase();
  if(e.deposit) av.style.background="linear-gradient(135deg,#2ecc71,#1fa85a)";
  const tx=document.createElement("div"); tx.className="btx";
  const b1=document.createElement("b"); b1.textContent=e.name;
  const sm=document.createElement("small"); sm.textContent="Baru saja";
  if(e.deposit){
    const b2=document.createElement("b"); b2.textContent=rp(e.deposit);
    tx.append(b1," berhasil melakukan deposit ",b2,sm);
  } else {
    const b2=document.createElement("b"); b2.textContent=e.svc+" "+e.flag;
    tx.append(b1," berhasil membeli ",b2," "+e.num,sm);
  }
  const bb=document.createElement("div"); bb.className="bb";
  el.append(av,tx,bb);
  el.classList.remove("show"); void el.offsetWidth;
  requestAnimationFrame(()=>el.classList.add("show"));
  sfx(e.deposit?"depo":"buyer");
  document.body.classList.add("buyer-on");
  clearTimeout(buyerHide); buyerHide=setTimeout(()=>{ el.classList.remove("show"); document.body.classList.remove("buyer-on"); },4500);
}
function scheduleBuyer(){
  clearTimeout(buyerT);
  buyerT=setTimeout(()=>{
    const busy=curPage==="chat"||!document.body.classList.contains("in")||document.hidden;
    if(!busy) showBuyer();
    scheduleBuyer();
  },10000+Math.random()*7000);
}
if(BUYER_FEED) scheduleBuyer();

/* ---------- batalkan pesanan (refund 100%) ---------- */
let cancelArm=null, cancelArmT;
async function cancelOrder(id){
  const o=ORDERS.find(x=>x.id===id); if(!o||o.st!=="menunggu") return;
  const {data,error}=await sb.rpc("kn_refund_order",{p_id:id,p_cancel:true});
  if(error){ toast("Gagal membatalkan: "+errMsg(error),"error"); return; }
  o.st="refund"; o.cancelled=true;
  if(data&&data.refunded){
    saldo=Number(data.saldo); localMoneyAt=Date.now(); syncSaldo();
    if(o.svc.includes("Centang")) STOK++;
  }
  afterOrderChange();
  ["saldo","homeSaldo"].forEach(i=>{ const e=$(i); if(e){ e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); } });
  toast("Pesanan dibatalkan. Saldo "+rp(o.price)+" dikembalikan 100%.","success");
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-cancel]"); if(!b) return;
  const id=+b.dataset.cancel;
  if(cancelArm===id){ clearTimeout(cancelArmT); cancelArm=null; cancelOrder(id); return; }
  cancelArm=id; sfx("warn");
  document.querySelectorAll("[data-cancel]").forEach(x=>{ x.classList.toggle("sure",x===b); x.textContent=x===b?"Tekan lagi untuk batal":"Batalkan pesanan"; });
  clearTimeout(cancelArmT);
  cancelArmT=setTimeout(()=>{ cancelArm=null; document.querySelectorAll("[data-cancel]").forEach(x=>{ x.classList.remove("sure"); x.textContent="Batalkan pesanan"; }); },3000);
});

render();
boot();

/* ---------- efek mengetik ---------- */
function typeText(el,text,speed,done){
  speed=speed||45; let i=0;
  el.textContent=""; el.classList.add("typing");
  (function tick(){
    el.textContent=text.slice(0,++i);
    if(i<text.length) setTimeout(tick,speed);
    else { el.classList.remove("typing"); done&&done(); }
  })();
}
/* elemen apa pun dengan atribut data-type akan mengetik sendiri */
document.querySelectorAll("[data-type]").forEach((el,n)=>setTimeout(()=>typeText(el,el.dataset.type),n*600));

/* placeholder kolom cari: mengetik dan berganti kalimat */
(function(){
  const q=document.getElementById("q"); if(!q) return;
  const words=["Cari layanan...","WhatsApp","Telegram","Instagram","Shopee","Gojek"];
  let w=0,c=0,del=false;
  (function loop(){
    if(document.activeElement===q||q.value){ setTimeout(loop,800); return; }
    const t=words[w];
    c+=del?-1:1;
    q.placeholder=t.slice(0,c)+(c<t.length||del?"|":"");
    let d=del?35:70;
    if(!del&&c===t.length){ del=true; d=1400; }
    else if(del&&c===0){ del=false; w=(w+1)%words.length; d=350; }
    setTimeout(loop,d);
  })();
})();
