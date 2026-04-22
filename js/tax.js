function loadTax() {

  let farmData = getFarmData();

  let totalRevenue = farmData.sales.reduce(
    (sum, s) => sum + s.amount, 0
  );

  let tax = totalRevenue * 0.075;

  document.getElementById('tax').innerText = tax.toFixed(2);
}

loadTax();