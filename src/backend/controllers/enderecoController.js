const connection = require("../db");

exports.getAllEnderecos = (req, res) => {
  connection.query("SELECT * FROM endereco", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createEndereco = (req, res) => {
  const { CEP, estado, cidade, bairro, rua, numero } = req.body;
  const sql = `
    INSERT INTO endereco (CEP, estado, cidade, bairro, rua, numero)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  connection.query(
    sql,
    [CEP, estado, cidade, bairro, rua, numero],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Endereço criado com sucesso!" });
    }
  );
};
