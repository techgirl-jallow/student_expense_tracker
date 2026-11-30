"use strict";

const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const formMessage = document.getElementById("form-message");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total-expenses");
const countDisplay = document.getElementById("expense-count");

const expenses = [];
const categoryIcons = {
  Food: "🍎",
  Books: "📚",
  Transport: "🚌",
  Housing: "🏠",
  Personal: "✨",
  Other: "📌"
};
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

function updateSummary() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalDisplay.textContent = currency.format(total);
  countDisplay.textContent = `${expenses.length} ${expenses.length === 1 ? "item" : "items"}`;
}

function renderExpenses() {
  expenseList.replaceChildren();

  if (expenses.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";

    const icon = document.createElement("span");
    icon.className = "empty-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "▤";

    const title = document.createElement("strong");
    title.textContent = "No expenses yet";

    const message = document.createElement("span");
    message.textContent = "Add your first expense to get started.";

    emptyState.append(icon, title, message);
    expenseList.append(emptyState);
    updateSummary();
    return;
  }

  expenses.forEach((expense) => {
    const item = document.createElement("li");
    item.className = "expense-item";

    const icon = document.createElement("span");
    icon.className = "category-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = categoryIcons[expense.category] || categoryIcons.Other;

    const details = document.createElement("div");
    details.className = "expense-details";

    const name = document.createElement("p");
    name.className = "expense-name";
    name.textContent = expense.name;

    const category = document.createElement("p");
    category.className = "expense-category";
    category.textContent = expense.category;
    details.append(name, category);

    const right = document.createElement("div");
    right.className = "expense-right";

    const amount = document.createElement("span");
    amount.className = "expense-amount";
    amount.textContent = currency.format(expense.amount);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);
    deleteButton.addEventListener("click", () => {
      expenses.splice(expenses.indexOf(expense), 1);
      renderExpenses();
    });

    right.append(amount, deleteButton);
    item.append(icon, details, right);
    expenseList.append(item);
  });

  updateSummary();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const name = nameInput.value.trim();
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);

  if (!name) {
    formMessage.textContent = "Please enter an expense name.";
    nameInput.focus();
    return;
  }

  if (!amountText || !Number.isFinite(amount) || amount <= 0) {
    formMessage.textContent = "Enter a valid amount greater than zero.";
    amountInput.focus();
    return;
  }

  expenses.unshift({
    name,
    amount,
    category: categoryInput.value
  });
  renderExpenses();
  form.reset();
  nameInput.focus();
});

nameInput.addEventListener("input", () => {
  if (formMessage.textContent) {
    formMessage.textContent = "";
  }
});

amountInput.addEventListener("input", () => {
  if (formMessage.textContent) {
    formMessage.textContent = "";
  }
});

renderExpenses();