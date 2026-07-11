const expenseForm = document.getElementById('expense-form');
const expenseTableBody = document.querySelector('#expense-table tbody');
const expenseChartCanvas = document.getElementById('expense-chart');

let expenses = [];
let chart;

function updateTable() {
  expenseTableBody.innerHTML = '';
  expenses.forEach(expense => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${expense.name}</td>
      <td>${expense.amount}</td>
      <td>${expense.category}</td>
    `;
    expenseTableBody.appendChild(row);
  });
}

function updateChart() {
  const categories = {};
  
  expenses.forEach(expense => {
    if (!categories[expense.category]) {
      categories[expense.category] = 0;
    }
    categories[expense.category] += expense.amount;
  });
  
  const data = {
    labels: Object.keys(categories),
    datasets: [{
      label: 'Expenses by Category',
      data: Object.values(categories),
      backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545', '#6c757d']
    }]
  };
  
  if (chart) {
    chart.destroy();
  }
  
  chart = new Chart(expenseChartCanvas, {
    type: 'pie',
    data: data
  });
}

expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('expense-name').value;
  const amount = parseFloat(document.getElementById('expense-amount').value);
  const category = document.getElementById('expense-category').value;
  
  expenses.push({ name, amount, category });
  
  updateTable();
  updateChart();
  
  expenseForm.reset();
});

updateChart();