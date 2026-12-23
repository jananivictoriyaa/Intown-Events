import axios from "axios";

export const API_BASE_URL = (process.env.REACT_APP_API_URL || "").replace(/\/+$/, "");

export const apiUrl = (path) =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

axios.defaults.baseURL = API_BASE_URL;
