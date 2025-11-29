## 3. Modelagem dos Processos de Negócio

## 3.1. Modelagem da situação atual (Modelagem AS IS)

### 1. Primeira Consulta (AS-IS)

Atualmente, o processo de agendamento da primeira consulta entre cliente e psicóloga é iniciado quando o cliente envia uma mensagem manualmente pelo WhatsApp. A psicóloga recebe esse contato e realiza o agendamento de uma sessão de apresentação, onde explica sua metodologia de trabalho e apresenta os preços praticados.

Caso o cliente demonstre interesse em continuar, a psicóloga consulta manualmente sua agenda e informa as datas disponíveis para os atendimentos. O cliente escolhe a data e define o tipo de contrato (mensal ou por sessão).

Se o contrato for mensal, a psicóloga combina a data de pagamento com o cliente; se for por sessão, ela envia diretamente as informações de pagamento via PIX. Após a confirmação do cliente, é realizado o atendimento.

Esse fluxo, apesar de funcional, depende fortemente de interações manuais e não possui automação no processo de comunicação inicial nem na validação de pagamentos, o que pode gerar demora, retrabalho e risco de falhas.

Principais Gargalos:

- Início manual do processo, com o cliente precisando enviar mensagem por conta própria;
 
- Dependência da psicóloga para responder, agendar e confirmar todas as etapas;
 
- Apenas um método de pagamento disponível (PIX);
 
- Ausência de validação automática dos pagamentos;

- Maior risco de atrasos e retrabalho em caso de falhas na comunicação.

<img width="4164" height="1980" alt="AS-IS_PrimeiraConsulta" src="https://github.com/user-attachments/assets/03c73b15-3abb-4c5a-ac65-a0c4b6268941" />

### 1. Cadastro (AS-IS)
Atualmente, o processo de atendimento e gerenciamento de clientes da psicóloga ocorre de forma manual e fragmentada. O cliente entra em contato pelo WhatsApp, fornece seus dados e a psicóloga anota essas informações em uma planilha. Para agendar uma sessão, a psicóloga precisa verificar manualmente a agenda, apresentar as opções de datas ao cliente e registrar a escolha também na planilha.

O controle de pagamentos é igualmente informal: o cliente envia os dados de pagamento e a psicóloga precisa acompanhar manualmente se o valor foi quitado. Caso não tenha sido, ela precisa reenviar notificações. Todos os registros (dados de clientes, sessões e pagamentos) ficam dispersos, sem integração entre cadastro, agenda e financeiro.

Principais gargalos do AS-IS:
- Dependência total de planilhas e registros manuais.
- Retrabalho para verificar disponibilidade e confirmar agendamentos.
- Risco de erros ou perda de informações (cadastro, agenda e pagamentos não integrados).
- Acompanhamento de pagamentos sujeito a falhas, já que não existe automação de notificações.
- Falta de histórico centralizado que una dados do cliente, consultas e status de pagamentos.
![WhatsApp Image 2025-09-29 at 10 28 38 AM](https://github.com/user-attachments/assets/c4a5a787-204c-4ce2-bf32-4a4f952cea81)


### 3.2. Descrição geral da proposta (Modelagem TO BE)

### 1. Primeira Consulta (AS-IS)

Na versão futura do processo, o primeiro contato do cliente passa a ser feito pela Landing Page da psicóloga, que centraliza a divulgação e o acesso ao serviço. Ao clicar em “Entrar em contato”, o sistema dispara automaticamente uma mensagem no WhatsApp da psicóloga, reduzindo a dependência de ações manuais do cliente e garantindo padronização na comunicação inicial.

Após o disparo, a psicóloga responde a mensagem, agenda a sessão de apresentação e explica sua metodologia de trabalho. Caso o cliente queira continuar, o sistema permite consultar a agenda e apresentar as datas disponíveis de forma mais ágil. O cliente então escolhe a data e define o tipo de contrato.

Na etapa de pagamento, o fluxo foi expandido para incluir novos métodos de pagamento: além do PIX, agora é possível pagar com cartão de crédito. Nesses casos, a integração com a operadora de cartão realiza automaticamente a validação da transação, retornando o status (aprovado ou recusado). Em caso de pagamento recusado, o cliente é orientado a realizar nova tentativa.

Somente após a confirmação do pagamento (PIX validado ou cartão aprovado) a psicóloga envia a confirmação oficial ao cliente, garantindo maior segurança e confiabilidade no processo. Por fim, a consulta é realizada conforme agendado.

Principais Melhorias:

- Automatização do primeiro contato por meio da Landing Page;

- Redução da dependência da psicóloga para iniciar a comunicação;

- Inclusão de novos métodos de pagamento (PIX ou cartão de crédito);

- Validação automatizada dos pagamentos, aumentando a segurança;

- Fluxo mais ágil, organizado e escalável, com menor risco de falhas manuais.
  
<img width="6204" height="2760" alt="TO-BE_PrimeiraConsulta" src="https://github.com/user-attachments/assets/a20e4c1e-4fa1-4000-95f5-865a50e4723d" />

### 2. Cadastro (TO-BE)

No modelo TO-BE, o processo passa a ser apoiado por um sistema centralizado, exclusivo para a psicóloga. Quando o cliente entra em contato pelo WhatsApp, a psicóloga inicia o cadastro e o sistema solicita automaticamente os dados necessários, armazenando-os em um banco de dados estruturado.
A agenda também é integrada: o sistema cruza as informações da disponibilidade e apresenta ao cliente as datas disponíveis, agilizando o processo de escolha. Ao confirmar a data, o agendamento já fica registrado automaticamente.

Além disso, o sistema gera os dados para pagamento e envia notificações de forma automática, reduzindo o risco de atrasos ou esquecimentos. O histórico de cada cliente (dados pessoais, sessões agendadas e status de pagamentos) passa a ser consolidado em um dashboard, facilitando o acompanhamento da psicóloga.

Principais melhorias do TO-BE:
- Centralização de dados dos clientes em um sistema único.
- Automação na verificação da agenda e confirmação de sessões.
- Geração automática de dados de pagamento e envio de notificações.
- Redução do retrabalho e eliminação de falhas manuais.
- Dashboard integrado para análise de clientes, sessões e pagamentos.
- Maior segurança, rastreabilidade e organização no gerenciamento do consultório.
![WhatsApp Image 2025-09-29 at 10 28 38 AM (1)](https://github.com/user-attachments/assets/7617a65b-7d59-4b73-b5a7-34ac8045cc81)

### 3.3. Modelagem dos processos

[PROCESSO 1 - Nome do Processo](./processos/processo-1-nome-do-processo.md "Detalhamento do Processo 1.")

[PROCESSO 2 - Nome do Processo](./processos/processo-2-nome-do-processo.md "Detalhamento do Processo 2.")
