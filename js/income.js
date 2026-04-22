function loadIncome() {

  let farmData = getFarmData();

  let sales = farmData.sales;
  let expenses = farmData.expenses;

  let totalSales = sales.reduce((s, x) => s + x.amount, 0);
  let totalExpenses = expenses.reduce((s, x) => s + x.amount, 0);

  let profit = totalSales - totalExpenses;

  document.getElementById('profit').innerText = profit;
}

loadIncome();