
const budgetInput = document.getElementById('budget');
const setBudgetBtn = document.getElementById('set-budget');
const totalBudgetDisplay = document.getElementById('total-budget');
const remainingBudgetDisplay = document.getElementById('remaining-budget');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const addExpenseBtn = document.getElementById('add-expense');
const expenseList = document.getElementById('expense-list');
const btn = document.querySelector("#checkbox");
const darkMode = document.querySelector(".dark-mode");
const save = localStorage.getItem("theme");
let totalBudget = 0;
let remainingBudget = 0;


setBudgetBtn.addEventListener('click', () => {
  const budgetValue = parseInt(budgetInput.value);
  if (!isNaN(budgetValue) && budgetValue > 0) {
    totalBudget = budgetValue;
    remainingBudget = budgetValue;
    updateBudgetDisplay();
    budgetInput.value = '';
  } else {
    alert('Please enter a valid budget amount.');
  }
});


addExpenseBtn.addEventListener('click', () => {
  const expenseName = expenseNameInput.value.trim();
  const expenseAmount = parseInt(expenseAmountInput.value);

  if (expenseName !== '' && !isNaN(expenseAmount) && expenseAmount > 0) {
    if (expenseAmount > remainingBudget) {
      alert('Expense exceeds remaining budget!');
      return;
    }
    
    
    remainingBudget -= expenseAmount;

    
    addExpenseToList(expenseName, expenseAmount);
    updateBudgetDisplay();

    expenseNameInput.value = '';
    expenseAmountInput.value = '';
  } else {
    alert('Please enter valid expense details.');
  }
});


function updateBudgetDisplay() {
  totalBudgetDisplay.textContent = totalBudget;
  remainingBudgetDisplay.textContent = remainingBudget;
}


function addExpenseToList(name, amount) {
  const li = document.createElement('li');
  li.innerHTML = `
    <span>
      <img src="expense-icon.png" alt="Expense Icon"> 
      ${name}: ₹${amount}
    </span>
    <button class="delete-btn">Delete</button>
  `;

  li.querySelector('.delete-btn').addEventListener('click', () => {
    remainingBudget += amount;
    updateBudgetDisplay();
    li.remove();
  });

  expenseList.appendChild(li);
}



if (save === "dark") {
  btn.checked = true;
  darkMode.classList.add("active");
} else {
  btn.checked = false;
  darkMode.classList.remove("active");
}

btn.addEventListener("change", () => {
  if (btn.checked) {
    darkMode.classList.add("active");
    localStorage.setItem("theme", "dark");
    
  } else {
    darkMode.classList.remove("active");
    localStorage.setItem("theme", "light");
    
  }
});
