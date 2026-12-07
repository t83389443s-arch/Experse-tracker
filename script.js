const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// ከ localStorage የተቀመጠ ዳታ ካለ ማምጣት
const localStorageTransactions = JSON.parse(
  localStorage.getItem('transactions')
);

let transactions =
  localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// አዲስ ሂሳብ መመዝገብ
function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Math.floor(Math.random() * 100000000),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage(); // ዳታውን ሴቭ ማድረግ

  text.value = '';
  amount.value = '';
}

// ዝርዝሩን ከማጥፊያ ቁልፍ (X) ጋር ስክሪኑ ላይ ማሳየት
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? '-' : '+';
  const item = document.createElement('li');

  item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

  item.innerHTML = `
    ${transaction.text} 
    <div>
      <span>${sign}${Math.abs(transaction.amount)} ብር</span>
      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </div>
  `;

  list.appendChild(item);
}

// ቀሪ ሂሳብ፣ ገቢ እና ወጪን ማስላት
function updateValues() {
  const amounts = transactions.map(transaction => transaction.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
  ).toFixed(2);

  balance.innerText = `${total} ብር`;
  money_plus.innerText = `+${income} ብር`;
  money_minus.innerText = `-${expense} ብር`;
}

// የተመዘገበ ሂሳብን ማጥፊያ (Delete)
function removeTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  updateLocalStorage();
  init(); // ገጹን እንደገና ማደስ
}

// ዳታውን በ localStorage ውስጥ ማስቀመጥ
function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// አፕሊኬሽኑ ሲከፈት የተቀመጡትን ዳታዎች ማሳየት
function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();
form.addEventListener('submit', addTransaction);
