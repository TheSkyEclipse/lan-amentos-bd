const express = require('express');
const app = express();

app.use(express.json()); // Para entender JSON no corpo da requisição

// Definir uma rota de teste
app.get('/', (req, res) => {
  res.send('Backend em Node.js funcionando!');
});

// Porta do servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
const express = require('express');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

app.use(express.json()); // Para aceitar JSON no corpo

// Crie o cliente do WhatsApp
const client = new Client({
  authStrategy: new LocalAuth()
});

// Gerar QR code para conectar ao WhatsApp na primeira execução
client.on('qr', (qr) => {
  console.log('QR RECEBIDO, escaneie o QRCode:');
  qrcode.generate(qr, { small: true });
});

// Confirmar conexão
client.on('ready', () => {
  console.log('Cliente está pronto!');
});

// Rota para receber nome e telefone e enviar mensagem
app.post('/enviar-mensagem', async (req, res) => {
  const { nome=/**adicionar na finalizaçao/ */, telefone=/**adicionar na finalizaçao/ */ } = req.body;

  // Número com código DDI e DDD, por exemplo: 55 (Brasil), 31 (DDD), número sem zero
  const numero = telefone; // Ex: '5531987654321'

  // Mensagem personalizada
  const mensagem = `Olá, ${nome}! Gostaríamos de informar que sua mensagem foi recebida.`;

  try {
    // Enviar mensagem
    await client.sendMessage(`${numero}@c.us`, mensagem);
    res.json({ status: 'Mensagem enviada!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao enviar mensagem', details: error.message });
  }
});

// Iniciar o servidor

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
