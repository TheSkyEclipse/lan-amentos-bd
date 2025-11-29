## 4. Projeto da Solução

<span style="color:red">Pré-requisitos: <a href="03-Modelagem do Processo de Negocio.md"> Modelagem do Processo de Negocio</a></span>

## 4.1. Arquitetura da solução

### 4.2. Protótipos de telas
#### Landing Page
<img width="809" height="596" alt="image" src="https://github.com/user-attachments/assets/d0da916e-2029-4608-9350-9ff182df602e" />
<img width="806" height="861" alt="image" src="https://github.com/user-attachments/assets/27887dca-8c0d-41a5-8a7c-f45d29a00edf" />
<img width="811" height="569" alt="image" src="https://github.com/user-attachments/assets/f1eb9332-2197-4790-857b-ee23b55d2670" />
<img width="812" height="387" alt="image" src="https://github.com/user-attachments/assets/2f0d5bd9-f283-43e2-923c-8173d46e5b53" />
<img width="809" height="726" alt="image" src="https://github.com/user-attachments/assets/4b13e80b-3f80-4f79-9c6f-d3459199e666" />
<img width="810" height="782" alt="image" src="https://github.com/user-attachments/assets/a995ed94-042f-409a-b096-9d8d00788985" />

#### Sistema MindSpace
<img width="810" height="577" alt="image" src="https://github.com/user-attachments/assets/58b15529-e60f-4433-bd95-3ca8760682c3" />
<img width="809" height="572" alt="image" src="https://github.com/user-attachments/assets/df6c22af-4261-4cca-b527-fa992441ef0c" />

### 4.3. Modelo de dados
#### 4.3.1 Modelo ER

![Imagem do WhatsApp de 2025-10-18 à(s) 19 59 06_761c2547](https://github.com/user-attachments/assets/c53cb978-398a-4792-a551-671c7e0cf203)


#### 4.3.2 Esquema Relacional

<img width="631" height="630" alt="image" src="https://github.com/user-attachments/assets/7c4b22ad-89eb-4445-b559-6161e732aa88" />

#### 4.3.3 Modelo Físico
<code>

CREATE TABLE endereco 
( 
CEP INT PRIMARY KEY, 
estado VARCHAR(30) NOT NULL DEFAULT '',
 cidade VARCHAR(30) NOT NULL DEFAULT '', 
bairro VARCHAR(30) NOT NULL DEFAULT '', 
rua VARCHAR(30) NOT NULL DEFAULT '',
numero VARCHAR(10) NOT NULL DEFAULT ''
 );
 
 CREATE TABLE cliente
 ( 
CPF_RG BIGINT PRIMARY KEY, 
nome VARCHAR(30) NOT NULL DEFAULT '',
 telefone VARCHAR(20) NOT NULL DEFAULT '',
 email VARCHAR(30) NOT NULL DEFAULT '',
 CEP INT, FOREIGN KEY (CEP) REFERENCES endereco(CEP)
 );
 
 CREATE TABLE consulta
 (
 idconsulta INT PRIMARY KEY AUTO_INCREMENT,
 data DATE NOT NULL,
 preco DECIMAL(10,2) NOT NULL,
 CPF_RG BIGINT, FOREIGN KEY (CPF_RG) REFERENCES cliente(CPF_RG)
 );

</code>

Este script deverá ser incluído em um arquivo .sql na pasta src\bd.




### 4.4. Tecnologias
#### 4.4.1. Linguagens de programação
- HTML5 – Utilizado para a estruturação semântica das páginas web.
- CSS3 – Responsável pela estilização visual, definição de layout e responsividade da interface.
- JavaScript – Linguagem principal do front-end, aplicada na criação de interações dinâmicas, tratamento de eventos e comunicação com o banco de dados.
- SQL – Utilizada para consulta, manipulação e persistência dos dados no sistema de gerenciamento relacional.

#### 4.4.2. Banco de Dados
- MySQL – Sistema Gerenciador de Banco de Dados Relacional (SGBD) adotado para armazenar informações devido a sua ampla utilização e compatibilidade. A estrutura de dados foi projetada com base no Diagrama Entidade-Relacionamento (DER) do projeto.
  
#### 4.4.3. Frameworks e Bibliotecas
- Bootstrap 5 – Framework CSS que facilita o desenvolvimento de interfaces modernas e responsivas.
- FullCalendar.js – Biblioteca JavaScript utilizada para exibir e gerenciar a agenda de sessões de forma visual e interativa.
- Chart.js – Ferramenta para geração de gráficos no dashboard, permitindo a visualização de estatísticas de sessões e pagamentos.
- Google Calendar API – Serviço de integração que permite sincronizar os agendamentos do sistema com a conta Google da psicóloga.

#### 4.3.4. IDEs e Ferramentas de Desenvolvimento
- Visual Studio Code (VS Code) – IDE principal para o desenvolvimento do projeto, com suporte a HTML, CSS, JavaScript e integração com Git.
- Figma – Ferramenta de prototipagem de telas e definição da interface do usuário (UX/UI).
- GitHub – Plataforma de versionamento e repositório remoto do projeto.
- Trello – Ferramentas de apoio à metodologia ágil Scrum, utilizadas para gestão de tarefas, acompanhamento das sprints e comunicação da equipe.
