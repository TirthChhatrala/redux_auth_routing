const KEY = "auth_data";

export const saveAuthToStorage = (data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const loadAuthFromStorage = () => {
  return JSON.parse(localStorage.getItem(KEY));
};

export const clearAuthFromStorage = () => {
  localStorage.removeItem(KEY);
};
