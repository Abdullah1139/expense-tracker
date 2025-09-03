// frontend/src/pages/Dashboard.js
import React from 'react';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Summary from '../components/Summary';
import CategoryChart from '../components/CategoryChart';
import { useTransactions } from '../context/TransactionContext';

const Dashboard = () => {
  const { summary, loading } = useTransactions();

  if (loading) {
    return <div className="loading">Loading transactions...</div>;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Budget Dashboard</h1>
        
        <div className="dashboard-grid">
          <div className="dashboard-col">
            <TransactionForm />
            <TransactionList />
          </div>
          
          <div className="dashboard-col">
            <Summary 
              totalIncome={summary?.totalIncome || 0} 
              totalExpenses={summary?.totalExpenses || 0} 
              balance={summary?.balance || 0} 
            />
            
            {summary?.categoryBreakdown && Object.keys(summary.categoryBreakdown).length > 0 && (
              <CategoryChart data={summary.categoryBreakdown} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;