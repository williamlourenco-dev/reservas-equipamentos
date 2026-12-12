# Reservas de Equipamentos

Aplicação web para reservas de equipamentos de um Centro de Atividades, desenvolvida com **Node.js**, **Express**, **Handlebars (hbs)**, **Bootstrap**, **MySQL (Sequelize)** e **MongoDB (Mongoose)**.

## Pré-requisitos

- [Node.js](https://nodejs.org/) (com `npm`)
- Ter o Express Generator instalado (npm install -g express-generator).
- [MySQL](https://www.mysql.com/) em execução localmente com o schema `reservas_equipamentos` criado
- [MongoDB](https://www.mongodb.com/) em execução localmente (`mongodb://localhost:27017`)

> As credenciais padrão do MySQL estão configuradas em `model/conexaoRelacional.js` (`root` / `12345678`). Ajuste-as nesse arquivo caso seu ambiente utilize outro usuário ou senha.

## Instalação e execução

1. **Clone o repositório e acesse a pasta do projeto:**

   ```bash
   git clone https://github.com/williamlourenco-dev/reservas-equipamentos.git
   cd reservas-equipamentos
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Inicie a aplicação:**

   ```bash
   npm start
   ```

4. **Acesse no navegador:**

   Abra `http://localhost:3000` e clique em **Povoamento inicial** no menu (uma única vez, com os bancos vazios) para popular os dados iniciais.
