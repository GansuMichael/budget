function loadIncomeStatement() {

  let farmData = JSON.parse(localStorage.getItem('farmData')) || {};

  let sales = farmData.sales || [];
  let expenses = farmData.expenses || [];

  let totalSales = sales.reduce((sum, s) => sum + s.amount, 0);
  let totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  let profit = totalSales - totalExpenses;

  document.getElementById('sales').innerText = totalSales;
  document.getElementById('expenses').innerText = totalExpenses;
  document.getElementById('profit').innerText = profit;
}