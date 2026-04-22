function updateAll(){

// RESET TOTALS
investment = 0;
revenue = 0;
expense = 0;

// ================= CALCULATE TOTALS =================
transactions.forEach(t=>{
    if(t.type==="investment") investment += t.amount;
    if(t.type==="revenue") revenue += t.amount;
    if(t.type==="expense") expense += t.amount;
});

// ================= PROFIT =================
let profit = revenue - expense;

// DISPLAY MAIN TOTALS
investmentTotal.innerText = investment.toLocaleString();
revenueTotal.innerText = revenue.toLocaleString();
expenseTotal.innerText = expense.toLocaleString();
profit.innerText = profit.toLocaleString();

// ================= INVESTMENT ALLOCATION =================
let production = investment * 0.65;
let reserve = investment * 0.20;
let emergency = investment * 0.10;
let buffer = investment * 0.05;

prod.innerText = production.toLocaleString();
res.innerText = reserve.toLocaleString();
emg.innerText = emergency.toLocaleString();
buf.innerText = buffer.toLocaleString();

// ================= PROFIT ALLOCATION =================
let reinvestment = 0;
let savings = 0;
let dividend = 0;
let learning = 0;

if(profit > 0){
    reinvestment = profit * 0.40;
    savings = profit * 0.10;
    dividend = profit * 0.40;
    learning = profit * 0.10;
}

// UPDATE UI
rein.innerText = reinvestment.toLocaleString();
sav.innerText = savings.toLocaleString();
div.innerText = dividend.toLocaleString();
learn.innerText = learning.toLocaleString();

// ================= TOTAL CASH (CORRECT LOGIC) =================
// savings pool = savings + learning + emergency + buffer + reserve
let savingsPool = savings + learning + emergency + buffer + reserve;

// total cash = savings pool + production + reinvestment
let totalCash = savingsPool + production + reinvestment;

cashTotal.innerText = totalCash.toLocaleString();

// ================= AI ALERT =================
let totalBudgetVal = plans.reduce((s,p)=>s+p.budget,0);

alert.innerText = totalBudgetVal > totalCash
    ? "⚠️ YOU ARE BUDGETING ABOVE AVAILABLE CASH"
    : "";
}