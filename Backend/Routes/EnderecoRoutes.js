const express = require("express");

const router = express.Router();

const Endereco = require("../models/Endereco");

router.post("/", async (req, res) => {
  try {
    const endereco = await Endereco.create(req.body);

    res.status(201).json(endereco);
  } catch (error) {
    res.status(500).json({
      erro: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const enderecos = await Endereco.find();

    res.json(enderecos);
  } catch (error) {
    res.status(500).json({
      erro: error.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const endereco = await Endereco.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(endereco);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Endereco.findByIdAndDelete(req.params.id);

    res.json({ mensagem: "Endereço excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = router;