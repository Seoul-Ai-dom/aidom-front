import axios from "axios";

export const api = axios.create({
  baseURL: "http://43.203.106.49:8080",
  headers: {
    "Content-Type": "application/json",
  },
});
