const USERS_KEY = 'skypro_wallet_users';
const CURRENT_USER_KEY = 'skypro_wallet_current_user';

export function getUsers() {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
}

export function registerUser({name, login, password}) {
    const users = getUsers();
    const isExists = users.some((user) => user.login === login);
    if (isExists) {
        throw new Error("Пользователь с таким логином уже существует");
    }
    const newUser = {
    id: Date.now(),
    name,
    login,
    password,
  }; 
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
  return newUser;
}

export function loginUser({login, password}) {
    const users = getUsers();
    const foundUser = users.find((user) => user.login === login && user.password === password);
    if (!foundUser) {
        throw new Error("Неверный логин или пароль");
    }
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
    return foundUser;
}

export function getCurrentUser() {
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
}

export function logoutUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}



