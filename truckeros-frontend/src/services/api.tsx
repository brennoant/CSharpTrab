import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5228/api", // ajuste se sua API subir em outra porta
});

export default api;
