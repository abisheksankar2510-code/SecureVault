import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/auth/`;

const register = (username, fullName, email, password, role) => {
  return axios.post(API_URL + "register", {
    username,
    fullName,
    email,
    password,
    role
  });
};

const login = (username, password) => {
  return axios
    .post(API_URL + "login", {
      username,
      password,
    })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    });
};

const googleLogin = (credential) => {
  return axios
    .post(API_URL + "google", { token: credential })
    .then((response) => {
      if (response.data.token) {
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem("user");
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

const AuthService = {
  register,
  login,
  googleLogin,
  logout,
  getCurrentUser,
};

export default AuthService;
