function savePoultryRecord() {

  let farmData = JSON.parse(localStorage.getItem('farmData')) || {
    poultryRecords: [],
    expenses: [],
    payroll: [],
    sales: []
  };

  let record = {
    id: Date.now(),
    date: document.getElementById('date').value,
    birds: Number(document.getElementById('birds').value),
    feed: Number(document.getElementById('feed').value),
    cost: Number(document.getElementById('cost').value)
  };

  farmData.poultryRecords.push(record);

  localStorage.setItem('farmData', JSON.stringify(farmData));

  alert("Saved!");
}