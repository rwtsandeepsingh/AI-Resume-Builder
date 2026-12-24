import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000/",
  withCredentials: true,
});

export async function register({ username, email, password }) {
  try {
    const response = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "something went wrong";
    console.log("Login failed:", message);
    return { success: false, message };
  }
}

export async function login({ email, password }) {
  try {
    const response = await api.post("/api/auth/login", { email, password });
    if (!response) {
      return { message: "Internal server error" };
    }
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "something went wrong";
    console.log("Login failed:", message);
    return { success: false, message };
  }
}

export async function logout() {
  try {
    const response = await axios.get("/api/auth/logout");
    return response.data;
  } catch (error) {
    console.log("something went wrong in logout api: ", error.message);
  }
}

export async function getMe() {
  try {
    const response = await axios.get("/api/auth/get-me");
    return response.data;
  } catch (err) {
    console.log("something went wrong in get-me api: ", err.message);
  }
}
