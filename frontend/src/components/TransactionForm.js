// frontend/src/components/TransactionForm.js
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTransactions } from '../context/TransactionContext';
import toast from 'react-hot-toast';

const TransactionForm = () => {
  const { addTransaction } = useTransactions();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  
  const onSubmit = async (data) => {
    setLoading(true);
    
    const transactionData = {
      ...data,
      amount: parseFloat(data.amount)
    };
    
    const result = await addTransaction(transactionData);
    
    if (result.success) {
      toast.success('Transaction added successfully!');
      reset();
    } else {
      toast.error(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Add New Transaction</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="transaction-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            {...register('title', { required: 'Title is required' })}
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title.message}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            step="0.01"
            min="0.01"
            {...register('amount', { 
              required: 'Amount is required',
              min: { value: 0.01, message: 'Amount must be greater than 0' }
            })}
            className={errors.amount ? 'error' : ''}
          />
          {errors.amount && <span className="error-message">{errors.amount.message}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            {...register('category', { required: 'Category is required' })}
            className={errors.category ? 'error' : ''}
          />
          {errors.category && <span className="error-message">{errors.category.message}</span>}
        </div>
        
        <div className="form-group">
          <label>Type</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                value="income"
                {...register('type', { required: 'Type is required' })}
              />
              <span>Income</span>
            </label>
            
            <label className="radio-label">
              <input
                type="radio"
                value="expense"
                {...register('type', { required: 'Type is required' })}
              />
              <span>Expense</span>
            </label>
          </div>
          {errors.type && <span className="error-message">{errors.type.message}</span>}
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;