let total = 0;

const modal = document.getElementById("modal");
const fab = document.getElementById("fab");
const closeModal = document.getElementById("closeModal");
const addBtn = document.getElementById("addBtn");

fab.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";

addBtn.onclick = addExpense;

function addExpense() {
    const name = expenseName.value;
    const amount = expenseAmount.value;
    const category = expenseCategory.value;

    if (!name || !amount || !category) {
        alert("Fill all fields");
        return;
    }

    const value = parseFloat(amount);
    total += value;
    updateTotal();

    const li = document.createElement("li");
    li.innerHTML = `
        ${name} (${category}) - ₹${value}
        <button class="delete-btn">X</button>
    `;

    li.querySelector(".delete-btn").onclick = () => {
        total -= value;
        updateTotal();
        li.remove();
    };

    expenseList.appendChild(li);

    expenseName.value = "";
    expenseAmount.value = "";
    expenseCategory.value = "";
}

function updateTotal() {
    document.getElementById("totalAmount").textContent = total.toFixed(2);
}
