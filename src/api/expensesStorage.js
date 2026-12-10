const EXPENSES_KEY = 'skypro_wallet_expenses';

function getAllExpenses() {
    const data = localStorage.getItem(EXPENSES_KEY);
    return data ? JSON.parse(data) : [];
}

export function getUserExpenses(userId) {
    const all = getAllExpenses();
    return all.filter((item) => item.userId === userId);
}

export function addUserExpense(userId, expenseData) {
    const all = getAllExpenses();
    const newExpense = {
        id: Date.now(),
        userId,
        description: expenseData.description,
        category: expenseData.category,
        date: expenseData.date,
        amount: Number(expenseData.amount),
    };
    const updatedAll = [newExpense, ...all];
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(updatedAll));
    return updatedAll.filter((item) => item.userId === userId);
}

export function deleteUserExpense(userId, expenseId) {
    const all = getAllExpenses();
    const updatedAll = all.filter((item) => item.id !== expenseId);
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(updatedAll));
    return updatedAll.filter((item) => item.userId === userId);
}

