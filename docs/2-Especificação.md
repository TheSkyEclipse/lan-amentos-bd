# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas
1. Persona: Carlos Mendes (Paciente)
Idade: 32 anos
Ocupação: Profissional de Marketing
Contexto: Carlos trabalha em home office e tem uma rotina irregular. Precisou iniciar terapia recentemente para lidar com ansiedade e estresse profissional.
Motivação: Encontrar um sistema simples e rápido para marcar consultas, que se adapte à sua agenda imprevisível sem necessidade de ligações ou trocas de mensagens demoradas.
Objetivos:
Visualizar horários disponíveis de forma clara e intuitiva
Marcar consultas a qualquer hora do dia ou noite
Receber confirmação imediata e lembretes da consulta
Poder remarcar ou cancelar facilmente em caso de imprevistos
Frustrações:
Ter que ligar durante horário comercial para marcar consulta
Esquecer horários marcados por falta de confirmação
Dificuldade para encontrar horários que se encaixem em sua rotina


2. Persona: Dra. Beatriz Oliveira (Psicóloga)
Idade: 38 anos
Ocupação: Psicóloga Clínica (TCC)
Contexto: Possui consultório próprio e atende 15-20 pacientes por semana. Atualmente agenda consultas através de WhatsApp e planilhas físicas.
Motivação: Otimizar o processo de agendamento para reduzir tempo gasto com organização e evitar conflitos de horário, focando mais no atendimento aos pacientes.
Objetivos:
Centralizar todos os agendamentos em um único sistema
Controlar seus horários disponíveis e blocos de atendimento
Visualizar sua agenda semanal de forma clara e organizada
Receber notificações sobre novos agendamentos
Reduzir faltas com lembretes automáticos
Frustrações:
Perder tempo com marcações via WhatsApp e telefone
Conflitos de agendamento e duplas marcações
Pacientes que esquecem as consultas marcadas
Dificuldade em visualizar sua agenda de forma rápida



Enumere e detalhe as personas da sua solução. Para tanto, baseie-se tanto nos documentos disponibilizados na disciplina e/ou nos seguintes links:

> **Links Úteis**:
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)
>
Lembre-se que você deve ser enumerar e descrever precisamente e personalizada todos os clientes ideais que sua solução almeja.

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 | 
|--------------------|------------------------------------|----------------------------------------| 
|Paciente  | Receber por whatsapp a confirmação após o agendamento | Ter um comprovante e lembrar do dia/horário marcado |
|Psicólogo       | Visualizar uma lista ou calendário com todos os meus agendamentos | Entrar em contato em caso de necessidade |
|Psicóloga  | Registrar pagamentos realizados pelos pacientes | Manter controle financeiro das sessões  |
|Psicóloga | Acompanhar minha taxa de ocupação semanal | Medir minha produtividade |

> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)
> - [User Stories: requisitos que humanos entendem](https://www.luiztools.com.br/post/user-stories-descricao-de-requisitos-que-humanos-entendem/)
> - [Histórias de Usuários: mais exemplos](https://www.reqview.com/doc/user-stories-example.html)
> - [9 Common User Story Mistakes](https://airfocus.com/blog/user-story-mistakes/)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Exibir dashboard com métricas-chave: consultas agendadas, realizadas, canceladas | ALTA | 
|RF-002| Enviar mensagem de whatsapp de confirmação automática para o paciente após o agendamento bem-sucedido.   | MÉDIA |
|RF-003| Prover uma área administrativa (login) restrita para o psicólogo. | ALTA | 
|RF-004|  exibir dashboard com métricas-chave: consultas agendadas, realizadas, canceladas| MÉDIA |
|RF-005| Na área administrativa, o psicólogo deve poder visualizar, editar e excluir agendamentos. | MÉDIA | 
|RF-006| Na área administrativa, o psicólogo deve poder gerenciar (criar, editar, bloquear) seus horários de disponibilidade. | BAIXA |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001|Usabilidade: O sistema deve ser intuitivo e de fácil aprendizado, requerendo um mínimo de instrução para ambos os usuários (paciente e psicólogo). | MÉDIA | 
|RNF-002| Disponibilidade: O site deve estar acessível 24 horas por dia, 7 dias por semana, para agendamentos |  MÉDIA | 
|RNF-001|Segurança: A área administrativa deve ser protegida por autenticação (login e senha). As senhas devem ser armazenadas de forma criptografada no banco de dados.| MÉDIA | 
|RNF-002| Segurança: A área administrativa deve ser protegida por autenticação (login e senha). As senhas devem ser armazenadas de forma criptografada no banco de dados. |  ALTA | 
|RNF-001|  Confiabilidade: O sistema deve impedir o agendamento de consultas em horários já ocupados. | ALTA | 



Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)
