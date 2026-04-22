function saveRecord() {

  let farmData = getFarmData();

  let record = {
    id: Date.now(),
    date: document.getElementById('date').value,
    birds: Number(document.getElementById('birds').value),
    feed: Number(document.getElementById('feed').value),
    cost: Number(document.getElementById('cost').value)
  };

  farmData.poultryRecords.push(record);

  saveFarmData(farmData);

  alert("Saved!");
}