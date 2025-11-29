-- ENDEREÇO
CREATE TABLE endereco (
    CEP INT PRIMARY KEY,
    estado VARCHAR(30) NOT NULL DEFAULT '',
    cidade VARCHAR(30) NOT NULL DEFAULT '',
    bairro VARCHAR(30) NOT NULL DEFAULT '',
    rua VARCHAR(30) NOT NULL DEFAULT '',
    numero VARCHAR(10) NOT NULL DEFAULT ''
);

-- PACIENTE
CREATE TABLE paciente ( 
    id INT AUTO_INCREMENT PRIMARY KEY,
    CPF_RG BIGINT UNIQUE,
    nome VARCHAR(120) NOT NULL DEFAULT '',
    telefone VARCHAR(20) NOT NULL DEFAULT '',
    email VARCHAR(150) NOT NULL DEFAULT '',
    data_nascimento DATE,
    CEP INT,
    observacoes TEXT, 
    FOREIGN KEY (CEP) REFERENCES endereco(CEP)
);

CREATE TABLE Usuario(
   id_usuario INT AUTO_INCREMENT PRIMARY KEY,
   cpf  VARCHAR(11) NOT NULL UNIQUE,
   senha VARCHAR(255) NOT NULL
);

INSERT INTO Usuario (cpf, senha)
VALUES ('12345678900', '1234');

-- CONSULTA
CREATE TABLE consulta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    paciente_id INT NOT NULL, 
    data_horario DATETIME NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    status ENUM('pendente', 'confirmada', 'cancelada') DEFAULT 'pendente',
    observacao TEXT,
    FOREIGN KEY (paciente_id) REFERENCES paciente(id) ON DELETE CASCADE
);

ALTER TABLE consulta
DROP FOREIGN KEY consulta_ibfk_1;

ALTER TABLE consulta
ADD CONSTRAINT consulta_ibfk_1
FOREIGN KEY (paciente_id) REFERENCES paciente(id)
ON DELETE CASCADE;

-- LANCAMENTO
CREATE TABLE lancamento (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('receita', 'despesa') NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    data DATE NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    efetuado ENUM('sim', 'nao') NOT NULL DEFAULT 'nao'
);
