const mongoose = require("mongoose");

const EnderecoSchema = new mongoose.Schema({
  cep: String,
  logradouro: String,
  bairro: String,
  cidade: String,
  estado: String,
});

module.exports = mongoose.model("Endereco", EnderecoSchema);