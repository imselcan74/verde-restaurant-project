const STORAGE_KEY = "verdeServiceData";
const initialState = {
  tables: Array.from({length:12}, (_,i)=>({id:i+1,status:"available",guest:""})),
  orders: [],
  completedServices: 0
};
let state = loadState();

function loadState(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? {...initialState,...JSON.parse(saved)} : structuredClone(initialState);
  } catch { return structuredClone(initialState); }
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); render(); }
function money(n){ return "₺" + Number(n).toLocaleString("tr-TR"); }
function toast(message){
  const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2200);
}
function render(){
  const occupied=state.tables.filter(t=>t.status==="occupied").length;
  const active=state.orders.filter(o=>o.status!=="Completed");
  document.getElementById("activeOrders").textContent=active.length;
  document.getElementById("occupiedTables").textContent=`${occupied} / 12`;
  document.getElementById("availableTables").textContent=`${12-occupied} tables available`;
  document.getElementById("guestCount").textContent=state.orders.reduce((n,o)=>n+o.quantity*o.guests,0);
  document.getElementById("turnover").textContent=(state.completedServices/12).toFixed(1)+"×";
  const grid=document.getElementById("tableGrid");
  grid.innerHTML=state.tables.map(t=>`<button class="table-tile ${t.status==="occupied"?"occupied":""}" data-table="${t.id}"><strong>Table ${t.id}</strong><small>${t.status==="occupied"?"● Occupied":"○ Available"}${t.guest?" · "+escapeHTML(t.guest):""}</small></button>`).join("");
  grid.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>toggleTable(Number(btn.dataset.table))));
  const list=document.getElementById("ordersList");
  if(!state.orders.length){
    list.innerHTML='<p class="empty-state">No orders yet. Create your first demo order.</p>';
  } else {
    list.innerHTML=[...state.orders].reverse().map(o=>`<div class="order-row"><div><b>${escapeHTML(o.item)} · ${money(o.total)}</b><small>Table ${o.table} · ${escapeHTML(o.guest)} · Qty ${o.quantity}</small></div><div class="order-actions"><span class="status-pill ${o.status==="Completed"?"done":""}">${o.status}</span>${o.status!=="Completed"?`<button class="mini-action" data-complete="${o.id}">Complete</button>`:""}</div></div>`).join("");
    list.querySelectorAll("[data-complete]").forEach(btn=>btn.addEventListener("click",()=>completeOrder(btn.dataset.complete)));
  }
  const select=document.getElementById("orderTable");
  const current=select.value;
  select.innerHTML=state.tables.map(t=>`<option value="${t.id}" ${t.status==="occupied"?"disabled":""}>Table ${t.id} ${t.status==="occupied"?"(Occupied)":"(Available)"}</option>`).join("");
  if([...select.options].some(o=>o.value===current&&!o.disabled))select.value=current;
}
function escapeHTML(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toggleTable(id){
  const table=state.tables.find(t=>t.id===id);
  if(table.status==="available"){
    const guest=prompt(`Guest name for Table ${id}:`,"Walk-in guest");
    if(guest===null)return;
    table.status="occupied";table.guest=guest.trim()||"Walk-in guest";
    toast(`Table ${id} marked occupied.`);
  }else{
    if(!confirm(`Close service at Table ${id}? This will mark it available.`))return;
    table.status="available";table.guest="";state.completedServices++;
    toast(`Table ${id} is now available.`);
  }
  saveState();
}
function completeOrder(id){
  const order=state.orders.find(o=>o.id===id);if(!order)return;
  order.status="Completed";saveState();toast("Order marked as completed.");
}
const dialog=document.getElementById("orderDialog");
document.getElementById("newOrderBtn").addEventListener("click",()=>{
  const available=state.tables.some(t=>t.status==="available");
  if(!available){toast("No available tables. Please free a table first.");return;}
  render();dialog.showModal();
});
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
document.getElementById("orderForm").addEventListener("submit",event=>{
  event.preventDefault();
  const tableId=Number(document.getElementById("orderTable").value);
  const table=state.tables.find(t=>t.id===tableId);
  if(!table||table.status==="occupied"){toast("Please choose an available table.");return;}
  const [item,price]=document.getElementById("menuItem").value.split("|");
  const quantity=Number(document.getElementById("quantity").value);
  const guest=document.getElementById("guestName").value.trim();
  table.status="occupied";table.guest=guest;
  state.orders.push({id:Date.now().toString(),table:tableId,guest,item,quantity,guests:1,unitPrice:Number(price),total:Number(price)*quantity,status:"Preparing",createdAt:new Date().toISOString()});
  saveState();dialog.close();event.target.reset();toast("Order added successfully.");
});
render();
