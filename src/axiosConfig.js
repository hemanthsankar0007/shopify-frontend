/**
 * axiosConfig.js
 * Central axios configuration for the entire application
 * Sets baseURL and withCredentials globally for all axios requests
 */
import axios from 'axios';

// Set the base URL for all axios requests
// In production, REACT_APP_API_URL should point to the backend (e.g., https://shopify-backend-pdoc.onrender.com)
// In development, it can point to localhost or be empty for relative URLs
axios.defaults.baseURL = process.env.REACT_APP_API_URL || '';

// Enable sending cookies with cross-origin requests (needed for authentication)
axios.defaults.withCredentials = true;

export default axios;
