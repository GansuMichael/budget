function loadDashboard() {

  let farmData = JSON.parse(localStorage.getItem('farmData')) || {};
  let records = farmData.poultryRecords || [];

  let totalFeed = 0;
  let totalCost = 0;

  records.forEach(r => {
    totalFeed += r.feed;
    totalCost += r.cost;
  });

  document.getElementById('totalFeed').innerText = totalFeed;
  document.getElementById('totalCost').innerText = totalCost;
}