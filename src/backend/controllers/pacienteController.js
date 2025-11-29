const connection = require("../db");

// ✅ LISTAR TODOS OS PACIENTES
exports.getAllPacientes = (req, res) => {
  connection.query("SELECT * FROM paciente", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// ✅ BUSCAR POR ID
exports.getPacienteById = (req, res) => {
  const { id } = req.params;

  connection.query(
    "SELECT * FROM paciente WHERE id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "Paciente não encontrado" });
      }

      res.json(results[0]);
    }
  );
};

// ✅ CRIAR PACIENTE
exports.createPaciente = (req, res) => {
  const { nome, email, telefone, data_nascimento, observacoes } = req.body;

  console.log("📥 Dados recebidos no backend:", req.body);

  const sql = `
    INSERT INTO paciente (nome, telefone, email, data_nascimento, observacoes)
    VALUES (?, ?, ?, ?, ?)
  `;

  connection.query(
    sql,
    [nome, telefone, email, data_nascimento, observacoes],
    (err, results) => {
      if (err) {
        console.error("🔥 ERRO AO CRIAR PACIENTE:", err);
        return res.status(500).json({ error: err });
      }

      console.log("✅ Paciente criado com sucesso!", results);
      res.status(201).json({
        message: "Paciente criado com sucesso!",
        id: results.insertId,
      });
    }
  );
};

exports.updatePaciente = (req, res) => {
  const { id } = req.params;
  const { nome, telefone, email, data_nascimento, observacoes } = req.body;

  const sql = `
    UPDATE paciente
    SET nome = ?, telefone = ?, email = ?, data_nascimento = ?, observacoes = ?
    WHERE id = ?
  `;

  connection.query(
    sql,
    [nome, telefone, email, data_nascimento, observacoes, id],
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.affectedRows === 0) {
        return res.status(404).json({ message: "Paciente não encontrado" });
      }

      res.json({ message: "Paciente atualizado com sucesso!" });
    }
  );
};

exports.deletePaciente = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM paciente WHERE id = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.affectedRows === 0) {
      return res.status(404).json({ message: "Paciente não encontrado" });
    }

    res.json({ message: "Paciente removido com sucesso!" });
  });
};
