function loadTax() {

  let farmData = JSON.parse(localStorage.getItem('farmData')) || {};
  let sales = farmData.sales || [];

  let totalRevenue = sales.reduce((sum, s) => sum + s.amount, 0);

  let tax = totalRevenue * 0.075; // example 7.5%

  document.getElementById('tax').innerText = tax.toFixed(2);
}