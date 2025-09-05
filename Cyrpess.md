📌 Descrição

Este projeto contém testes automatizados de cadastro de usuários, utilizando Cypress para automação de interface e Spring Boot como backend de apoio.
O objetivo é validar o fluxo completo de CRUD (Criar, Listar, Buscar e Excluir usuários), garantindo confiabilidade e rastreabilidade.

🚀 Tecnologias Utilizadas

Spring Boot
 – aplicação backend para cadastro de usuários

Cypress
 – framework de testes end-to-end

Faker.js
 – geração de dados fake (usuários, CPF, celular, etc.)

cypress-mochawesome-reporter
 – geração de relatórios em HTML e JSON

⚙️ Pré-requisitos

Antes de rodar o projeto, instale:

Node.js (>= 16.x)

NPM ou Yarn

Java 11+

Maven 3.8+

Verifique as versões instaladas:

node -v
npm -v
java -version
mvn -v

📂 Estrutura do Projeto
.
├── backend/                  # Projeto Spring Boot (API de usuários)
│   └── pom.xml
├── cypress/                  # Testes automatizados
│   ├── e2e/                  # Casos de teste
│   │   └── usuarioCrud.cy.js
│   ├── support/              # Helpers e comandos customizados
│   │   └── helpers.js
│   └── reports/              # Relatórios gerados
├── README.md
└── package.json

▶️ Como Executar o Projeto
1. Subir o Backend

Entre na pasta do backend e rode:

mvn spring-boot:run


A aplicação estará disponível em:

http://localhost:8080

2. Instalar Dependências do Cypress

Na raiz do projeto:

npm install

3. Rodar os Testes
Abrir Cypress com interface:
npx cypress open

Rodar em modo headless:
npx cypress run

📊 Relatórios de Teste

Relatórios são gerados automaticamente em:

cypress/reports/html/index.html


Para abrir no navegador:

open cypress/reports/html/index.html   # Mac/Linux
start cypress/reports/html/index.html  # Windows

🧪 Testes Implementados

Cadastro de Usuário → cria usuários com dados fake

Validação de Grid → confirma se usuário aparece na listagem

Busca de Usuário → pesquisa por nome e valida resultados

Exclusão de Usuário → remove usuário e valida ausência

Validação de UI → verifica textos obrigatórios na tela inicial