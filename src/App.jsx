import { useEffect, useState } from 'react';

const startingAccounts = [
  { id: 1, customerName: 'Israa Othman', accountNumber: '123456', accountType: 'Savings' },
  { id: 2, customerName: 'Ahmad Zahran', accountNumber: '987654', accountType: 'Student account' },
  { id: 3, customerName: 'Lina Saleh', accountNumber: '554433', accountType: 'Current' },
];

function Header() { return <header><h1>Simple Bank</h1><p>Beginner React account manager</p></header>; }
function Footer() { return <footer>React practice app · Account data stays in this browser.</footer>; }

export default function App() {
  const [accounts, setAccounts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('accounts')) ?? startingAccounts; }
    catch { return startingAccounts; }
  });
  const [customerName, setCustomerName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountType, setAccountType] = useState('Savings');

  // Save the list whenever it changes.
  useEffect(() => { localStorage.setItem('accounts', JSON.stringify(accounts)); }, [accounts]);

  function addAccount(event) {
    event.preventDefault();
    const newAccount = { id: Date.now(), customerName, accountNumber, accountType };
    setAccounts([...accounts, newAccount]);
    setCustomerName(''); setAccountNumber('');
  }

  function deleteAccount(id) { setAccounts(accounts.filter((account) => account.id !== id)); }

  return <><Header /><main className="container">
    <section className="summary"><strong>{accounts.length}</strong><span>accounts</span></section>
    <form className="form" onSubmit={addAccount}><h2>Add an account</h2>
      <label>Customer name<input value={customerName} onChange={(e) => setCustomerName(e.target.value)} required /></label>
      <label>Account number<input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} required /></label>
      <label>Account type<select value={accountType} onChange={(e) => setAccountType(e.target.value)}><option>Savings</option><option>Student account</option><option>Current</option></select></label>
      <button>Add account</button>
    </form>
    <section><h2>Our accounts</h2><div className="grid">{accounts.map((account) => <article className="card" key={account.id}>
      <span className="type">{account.accountType}</span><h3>{account.customerName}</h3><p>Account number: {account.accountNumber}</p>
      <button className="delete" onClick={() => deleteAccount(account.id)}>Delete</button>
    </article>)}</div></section>
  </main><Footer /></>;
}
