import axios from "axios";

const API_URL = "https://fakestoreapi.com";

export const getProduct = async (limit = 10) => {
  const { data } = await axios.get(`${API_URL}/products?limit=${limit}`);
  if (!Array.isArray(data)) throw new Error("Catálogo inválido");
  return data;
};
