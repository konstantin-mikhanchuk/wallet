import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  getUserExpenses,
  addUserExpense,
  deleteUserExpense,
} from '../api/expensesStorage';

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    if (user?.id) {
        setExpenses(getUserExpenses(user.id));
    } else {
        setExpenses([]);
    }
  }, [user]);

  const addExpense = (expenseData) => {
    if (!user?.id) return;
    const updatedList = addUserExpense(user.id, expenseData);
    setExpenses(updatedList);
  };

  const removeExpense = (expenseId) => {
    if (!user?.id) return;
    const updatedList = deleteUserExpense(user.id, expenseId);
    setExpenses(updatedList);
  };

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, removeExpense }}>
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpensesContext);
}