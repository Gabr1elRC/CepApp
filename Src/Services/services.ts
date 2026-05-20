import axios from "axios";

export async function buscarCep(cep: string) {
  const cepLimpo = cep.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    throw new Error("Digite um CEP válido com 8 números.");
  }

  const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);

  if (response.data.erro) {
    throw new Error("CEP não encontrado.");
  }

  return response.data;
}