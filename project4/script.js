document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expenseNameInput = document.getElementById("expense-name");
    const expenseAmountInput = document.getElementById("expense-amount");
    const expenseList = document.getElementById("expense-list");
    const totalAmountDisplay = document.getElementById("total-amount");

    const storageKey = "expenses";
    let expenses = JSON.parse(localStorage.getItem(storageKey)) || [];

    function calculateTotal() {
        return expenses.reduce((sum, expense) => sum + expense.amount, 0);
    }

    function saveExpensesToLocal() {
        localStorage.setItem(storageKey, JSON.stringify(expenses));
    }

    function updateTotal() {
        totalAmountDisplay.textContent = calculateTotal().toFixed(2);
    }

    function renderExpenses() {
        expenseList.innerHTML = "";

        expenses.forEach((expense) => {
            const li = document.createElement("li");
            li.innerHTML = `${expense.name} - $${expense.amount.toFixed(2)} <button type="button" data-id="${expense.id}">delete</button>`;
            expenseList.appendChild(li);
        });
    }

    expenseForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value.trim());

        if (name !== "" && !isNaN(amount) && amount > 0) {
            expenses.push({
                id: Date.now(),
                name,
                amount,
            });

            saveExpensesToLocal();
            renderExpenses();
            updateTotal();

            expenseNameInput.value = "";
            expenseAmountInput.value = "";
        }
    });

    expenseList.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const expenseId = parseInt(e.target.getAttribute("data-id"), 10);
            expenses = expenses.filter((expense) => expense.id !== expenseId);

            saveExpensesToLocal();
            renderExpenses();
            updateTotal();
        }
    });

    renderExpenses();
    updateTotal();
});