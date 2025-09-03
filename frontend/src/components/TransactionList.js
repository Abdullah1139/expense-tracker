// frontend/src/components/TransactionList.js
import React from 'react';
import { useTransactions } from '../context/TransactionContext';
import { format } from 'date-fns';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useTransactions();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      await deleteTransaction(id);
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="card">
        <h2>Recent Transactions</h2>
        <div className="empty-state">
          <p>No transactions yet. Add your first transaction to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Recent Transactions</h2>
      <div className="transaction-list-container">
        <table className="transaction-list">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction._id}>
                <td>{transaction.title}</td>
                <td className={transaction.type === 'income' ? 'income' : 'expense'}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </td>
                <td>{transaction.category}</td>
                <td>{format(new Date(transaction.date), 'MMM dd, yyyy')}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(transaction._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;