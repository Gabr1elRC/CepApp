import axios from "axios";

const API_URL = "http://192.168.15.9:3000";

export async function salvarMongo(endereco: any) {
  const response = await axios.post(
    `${API_URL}/enderecos`,
    {
      cep: endereco.cep,
      logradouro: endereco.logradouro,
      bairro: endereco.bairro,
      cidade: endereco.localidade,
      estado: endereco.uf,
    }
  );

  return response.data;
}

export async function listarMongo() {
  const response = await axios.get(
    `${API_URL}/enderecos`
  );

  return response.data;
}

export async function excluirMongo(id: string) {
  const response = await axios.delete(`${API_URL}/enderecos/${id}`);
  return response.data;
}

export async function alterarMongo(id: string, endereco: any) {
  const response = await axios.put(`${API_URL}/enderecos/${id}`, endereco);
  return response.data;
}