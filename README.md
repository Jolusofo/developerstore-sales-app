# 🚀 Developer Store
Bem-vindo(a) ao Developer Store! Este é um projeto  construído com Angular e focado em uma arquitetura de componentes moderna e testável.

## 🛠️ Tecnologias Utilizadas
Este projeto utiliza um conjunto de tecnologias modernas e robustas para desenvolvimento web:

Angular v20.1.0: Framework para a construção da aplicação.

TypeScript: Linguagem de programação que adiciona tipagem estática ao JavaScript.

Jest & jest-preset-angular: Ambiente de testes unitários de alta performance.

Angular Material: Componentes de UI baseados no Material Design para uma experiência de usuário consistente.

RxJS: Biblioteca para programação reativa, essencial para o gerenciamento de estados e chamadas assíncronas.

SCSS: Pré-processador de CSS para estilos mais organizados e poderosos.

# ⚙️ Instalação e Configuração
Siga estes passos para configurar e executar o projeto em seu ambiente local.

1. Pré-requisitos
Certifique-se de ter o Node.js e o npm (ou yarn) instalados em sua máquina. A versão do Angular CLI utilizada é a v20.1.5.

2. Clone o repositório
```bash
git clone <URL_DO_SEU_REPOSITORIO>
```
```bash
cd developer-store
```
3. Instale as dependências
   
```bash
npm install
```

### ou
```bash
yarn install
```
## ▶️ Scripts Disponíveis
Use os seguintes comandos para executar as tarefas mais comuns do projeto.


```bash
npm start
```
Inicia o servidor de desenvolvimento. A aplicação estará disponível em http://localhost:4200/.
```bash
npm run build
```
Compila o projeto para o ambiente de produção. Os arquivos compilados serão gerados na pasta dist/.
```bash
npm run test
```
Executa os testes unitários com o Jest e exibe os resultados no console.
```bash
npm run test:watch
```
Executa os testes em modo de observação. Ideal para o TDD (Test-Driven Development), pois os testes rodam automaticamente a cada alteração nos arquivos.
```bash
npm run test:coverage
```
Executa os testes e gera um relatório de cobertura de código, mostrando quais partes do código foram testadas.

# 🧪 Testes Unitários
Este projeto utiliza o Jest para testes unitários, integrado ao Angular através do @angular-builders/jest. O arquivo jest.config.js e o setup-jest.ts estão configurados para um ambiente de testes moderno e eficiente.

Para garantir que seus testes funcionem corretamente, a configuração inclui a integração do zone.js/testing para simular as zonas do Angular.

## 🗺️ Estrutura do Projeto
O projeto segue uma estrutura modular e organizada, com os principais arquivos localizados em src/app:

core/: Contém serviços, como UsersService, que podem ser usados em toda a aplicação.

features/: Componentes e módulos de funcionalidades específicas da aplicação, como users e carts.

shared/: Componentes reutilizáveis, como o HeaderComponent.