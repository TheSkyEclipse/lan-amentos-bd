const connection = require("../db");

// Criar usuário (sem hash)
exports.createLogin = (req, res) => {
  const { cpf, senha } = req.body;

  const sql = "INSERT INTO Usuario (cpf, senha) VALUES (?, ?)";

  connection.query(sql, [cpf, senha], (err, results) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Usuário criado com sucesso!",
      id_usuario: results.insertId
    });
  });
};

// Listar usuários
exports.getAllLogins = (req, res) => {
  connection.query(
    "SELECT id_usuario, cpf, senha FROM Usuario",
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};

// Autenticação (sem hash)
exports.authLogin = (req, res) => {
  const { cpf, senha } = req.body;

  if (!cpf || !senha) {
    return res.status(400).json({ error: "CPF e senha são obrigatórios." });
  }

  const sql = "SELECT * FROM Usuario WHERE cpf = ? LIMIT 1";

  connection.query(sql, [cpf], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(401).json({ error: "Usuário não encontrado." });
    }

    const user = results[0];

    // Comparação em texto puro
    if (senha !== user.senha) {
      return res.status(401).json({ error: "Senha incorreta." });
    }

    res.json({
      sucesso: true,
      mensagem: "Login realizado com sucesso!",
      cpf: user.cpf,
      id_usuario: user.id_usuario
    });
  });
};
