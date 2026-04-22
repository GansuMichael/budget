let transactions = JSON.parse(localStorage.getItem("transactions")||"[]");
let plans = JSON.parse(localStorage.getItem("plans")||"[]");

let wallets = JSON.parse(localStorage.getItem("wallets")||JSON.stringify({
production:0,reserve:0,emergency:0,buffer:0,
reinvestment:0,savings:0,dividend:0,learning:0
}));

function save(){
localStorage.setItem("transactions",JSON.stringify(transactions));
localStorage.setItem("plans",JSON.stringify(plans));
localStorage.setItem("wallets",JSON.stringify(wallets));
}

/* ================= ADD TRANSACTION ================= */
function addTransaction(){

let t={
date:t_date.value,
type:t_type.value,
subtype: document.getElementById("t_subtype")?.value || "",
source:t_source.value,
amount:parseFloat(t_amount.value||0)
};

if(!t.date||!t.source||t.amount<=0) return;

transactions.push(t);

// INVESTMENT
if(t.type==="investment"){
wallets.production+=t.amount*0.65;
wallets.reserve+=t.amount*0.20;
wallets.emergency+=t.amount*0.10;
wallets.buffer+=t.amount*0.05;
}

save();
updateAll();
renderTransactions();
}

/* ================= CALC ================= */
function calculate(){

let investment=0;
let cashSales=0;
let creditSales=0;
let expense=0;

transactions.forEach(t=>{
if(t.type==="investment") investment+=t.amount;

if(t.type==="revenue"){
if(t.subtype==="cash") cashSales+=t.amount;
if(t.subtype==="credit") creditSales+=t.amount;
}

if(t.type==="expense") expense+=t.amount;
});

let revenue = cashSales + creditSales;
let profit = revenue - expense;

// RESET PROFIT WALLETS
wallets.reinvestment=0;
wallets.savings=0;
wallets.dividend=0;
wallets.learning=0;

if(profit>0){
wallets.reinvestment=profit*0.40;
wallets.savings=profit*0.10;
wallets.dividend=profit*0.40;
wallets.learning=profit*0.10;
}

return {investment,cashSales,creditSales,revenue,expense,profit};
}

/* ================= RESOURCE PLAN ================= */
function addPlan(){

let p={
date:r_date.value,
item:r_item.value,
qty:r_qty.value,
budget:+r_budget.value,
actual:+r_actual.value,
credit:+r_credit.value || 0
};

if(!p.date||!p.item) return;

p.balance=p.budget-p.actual;

// STATUS
if(p.actual>p.budget) p.status="Over Budget";
else if(p.actual===p.budget) p.status="Paid";
else if(p.credit>0) p.status="Pending";
else p.status="Ongoing";

plans.push(p);

save();
renderPlans();
updateAll();
}

/* ================= RECEIVABLES ================= */
function renderReceivables(){

let table=document.getElementById("receivableTable");
let creditSales = transactions.filter(t=>t.subtype==="credit");

table.innerHTML=`<tr><th>Date</th><th>Source</th><th>Amount</th></tr>`;

let total=0;

creditSales.forEach(t=>{
total+=t.amount;
let r=table.insertRow();
r.innerHTML=`<td>${t.date}</td><td>${t.source}</td><td>${t.amount}</td>`;
});

table.innerHTML+=`<tr><td colspan="2"><b>Total</b></td><td>${total}</td></tr>`;
}

/* ================= PAYABLES ================= */
function renderPayables(){

let table=document.getElementById("payableTable");

table.innerHTML=`<tr><th>Date</th><th>Item</th><th>Credit</th></tr>`;

let total=0;

plans.forEach(p=>{
if(p.credit>0){
total+=p.credit;
let r=table.insertRow();
r.innerHTML=`<td>${p.date}</td><td>${p.item}</td><td>${p.credit}</td>`;
}
});

table.innerHTML+=`<tr><td colspan="2"><b>Total</b></td><td>${total}</td></tr>`;
}

/* ================= UPDATE ================= */
function updateAll(){

let data=calculate();

// SUMMARY
investmentTotal.innerText=data.investment;
revenueTotal.innerText=data.revenue;
expenseTotal.innerText=data.expense;
profit.innerText=data.profit;

// CASH = ONLY REAL CASH (IMPORTANT FIX)
let realCash =
data.cashSales +
wallets.savings +
wallets.reinvestment +
wallets.production;

cashTotal.innerText=realCash;

// ALERT
let totalBudget=plans.reduce((s,p)=>s+p.budget,0);
alert.innerText = totalBudget>realCash ? "⚠️ Over budgeting" : "";

// UPDATE TABLES
renderReceivables();
renderPayables();
save();
}