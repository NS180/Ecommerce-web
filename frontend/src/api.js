import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const fetchProducts = () => axios.get(`${API_URL}/products`);
export const loginUser = (userData) => axios.post(`${API_URL}/auth/login`, userData);
export const registerUser = (userData) => axios.post(`${API_URL}/auth/register`, userData);
export const addProduct = (productData) => axios.post("http://localhost:5000/api/products/add", productData);