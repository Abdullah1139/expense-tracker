// frontend/src/context/TransactionContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import api from '../utils/api'; // Import your configured API instance
import { useAuth } from './AuthContext';

const TransactionContext = createContext();

const transactionReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_TRANSACTIONS':
      return {
        ...state,
        transactions: action.payload,
        loading: false
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(
          transaction => transaction._id !== action.payload
        )
      };
    case 'SET_SUMMARY':
      return {
        ...state,
        summary: action.payload,
        loading: false
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    default:
      return state;
  }
};

const initialState = {
  transactions: [],
  summary: null,
  loading: false,
  error: null
};

export const TransactionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(transactionReducer, initialState);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchTransactions();
      fetchSummary();
    } else {
      dispatch({ type: 'SET_TRANSACTIONS', payload: [] });
      dispatch({ type: 'SET_SUMMARY', payload: null });
    }
  }, [isAuthenticated]);

  const fetchTransactions = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await api.get('/transactions'); // Use api instance with relative path
      dispatch({ type: 'SET_TRANSACTIONS', payload: res.data.data });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Error fetching transactions'
      });
    }
  };

  const fetchSummary = async () => {
    try {
      const res = await api.get('/transactions/summary'); // Use api instance with relative path
      dispatch({ type: 'SET_SUMMARY', payload: res.data.data });
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const addTransaction = async (transactionData) => {
    try {
      const res = await api.post('/transactions', transactionData); // Use api instance with relative path
      dispatch({ type: 'ADD_TRANSACTION', payload: res.data.data });
      fetchSummary(); // Refresh summary
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Error adding transaction';
      dispatch({ type: 'SET_ERROR', payload: message });
      return { success: false, error: message };
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`); // Use api instance with relative path
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
      fetchSummary(); // Refresh summary
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Error deleting transaction';
      dispatch({ type: 'SET_ERROR', payload: message });
      return { success: false, error: message };
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <TransactionContext.Provider value={{
      transactions: state.transactions,
      summary: state.summary,
      loading: state.loading,
      error: state.error,
      fetchTransactions,
      fetchSummary,
      addTransaction,
      deleteTransaction,
      clearError
    }}>
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};