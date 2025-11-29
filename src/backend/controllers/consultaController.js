const connection = require("../db");

exports.getAllConsultas = (req, res) => {
  connection.query("SELECT * FROM consulta", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createConsulta = (req, res) => {
  const { paciente_id, data_horario, preco, status, observacao } = req.body;
  const sql = `
    INSERT INTO consulta (paciente_id, data_horario, preco, status, observacao)
    VALUES (?, ?, ?, ?, ?)
  `;
  connection.query(
    sql,
    [paciente_id, data_horario, preco, status, observacao],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json({
        message: "Consulta criada com sucesso!",
        id: results.insertId,
      });
    }
  );
};
