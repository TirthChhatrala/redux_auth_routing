const USERS_KEY = "auth_users";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

const authService = {
  login: ({ email, password }) =>
    new Promise((resolve, reject) => {
      const users = getUsers();
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) return reject(new Error("Invalid Email or Password"));

      resolve({
        user: { name: user.name, email: user.email },
        token: Math.random().toString(36).slice(2)
      });
    }),

  register: ({ name, email, password }) =>
    new Promise((resolve, reject) => {
      const users = getUsers();

      if (users.find((u) => u.email === email))
        return reject(new Error("User already exists"));

      users.push({ name, email, password });
      saveUsers(users);

      resolve({
        user: { name, email },
        token: Math.random().toString(36).slice(2)
      });
    }),

  logout: () => {}
};

export default authService;
