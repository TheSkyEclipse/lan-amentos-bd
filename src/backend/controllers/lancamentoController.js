const connection = require("../db");

exports.getAllLancamentos = (req, res) => {
  const sql = "SELECT * FROM lancamento ORDER BY data DESC, id DESC";
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getLancamentoById = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM lancamento WHERE id = ? LIMIT 1";
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) {
      return res.status(404).json({ message: "Lançamento não encontrado" });
    }
    res.json(results[0]);
  });
};

exports.createLancamento = (req, res) => {
  const { tipo, descricao, data, valor, efetuado } = req.body;

  if (!tipo || !descricao || !data || valor == null) {
    return res
      .status(400)
      .json({ error: "tipo, descricao, data e valor são obrigatórios" });
  }

  const sql = `
    INSERT INTO lancamento (tipo, descricao, data, valor, efetuado)
    VALUES (?, ?, ?, ?, ?)
  `;

  connection.query(
    sql,
    [tipo, descricao, data, valor, efetuado || "nao"],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({
        message: "Lançamento criado com sucesso!",
        id: results.insertId,
      });
    }
  );
};

exports.updateLancamento = (req, res) => {
  const { id } = req.params;
  const { tipo, descricao, data, valor, efetuado } = req.body;

  const sql = `
    UPDATE lancamento
    SET tipo = ?, descricao = ?, data = ?, valor = ?, efetuado = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [tipo, descricao, data, valor, efetuado, id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.affectedRows === 0) {
        return res.status(404).json({ message: "Lançamento não encontrado" });
      }
      res.json({ message: "Lançamento atualizado com sucesso!" });
    }
  );
};

exports.deleteLancamento = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM lancamento WHERE id = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: "Lançamento não encontrado" });
    }
    res.json({ message: "Lançamento removido com sucesso!" });
  });
};
