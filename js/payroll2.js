function loadPayroll() {

  let farmData = JSON.parse(localStorage.getItem('farmData')) || {};
  let payroll = farmData.payroll || [];

  let totalSalary = payroll.reduce((sum, p) => sum + p.salary, 0);

  document.getElementById('salary').innerText = totalSalary;
}