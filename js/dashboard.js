function loadDashboard() {

  let farmData = getFarmData();
  let records = farmData.poultryRecords;

  let totalFeed = 0;
  let totalCost = 0;

  records.forEach(r => {
    totalFeed += r.feed;
    totalCost += r.cost;
  });

  document.getElementById('feed').innerText = totalFeed;
  document.getElementById('cost').innerText = totalCost;
}

loadDashboard();