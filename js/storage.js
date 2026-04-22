// storage.js

function getFarmData() {
  return JSON.parse(localStorage.getItem('farmData')) || {
    poultryRecords: [],
    sales: [],
    expenses: [],
    payroll: []
  };
}

function saveFarmData(data) {
  localStorage.setItem('farmData', JSON.stringify(data));
}