function loadPayroll() {

  let farmData = getFarmData();

  let totalSalary = farmData.payroll.reduce(
    (sum, p) => sum + p.salary, 0
  );

  document.getElementById('salary').innerText = totalSalary;
}

loadPayroll();