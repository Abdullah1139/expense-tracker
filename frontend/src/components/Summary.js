import React from 'react';

const Summary = ({ totalIncome, totalExpenses, balance }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'PKR'
    }).format(amount);
  };

  return (
    <div className="card">
      <h2>Financial Summary</h2>
      
      <div className="summary-grid">
        <div className={`summary-item ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>Balance</h3>
          <div className="summary-amount">{formatCurrency(balance)}</div>
        </div>
        
        <div className="summary-item income">
          <h3>Total Income</h3>
          <div className="summary-amount">{formatCurrency(totalIncome)}</div>
        </div>
        
        <div className="summary-item expense">
          <h3>Total Expenses</h3>
          <div className="summary-amount">{formatCurrency(totalExpenses)}</div>
        </div>
      </div>
      
      <div className="balance-indicator">
        <div className="indicator-label">
          <span>Financial Health:</span>
          <span>{balance >= 0 ? 'Healthy' : 'Needs Attention'}</span>
        </div>
        <div className="indicator-bar">
          <div 
            className="indicator-fill" 
            style={{ 
              width: `${balance >= 0 ? 100 : Math.max(10, (totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0))}%`,
              backgroundColor: balance >= 0 ? '#27ae60' : '#e74c3c'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Summary;