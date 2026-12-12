const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
    'reservas_equipamentos', //nome da base de dados
    'root', // nome do usuário do banco de dados
    '12345678', // senha do usuário
    {
        host: 'localhost', // endereço do BD
        dialect: 'mysql' // dialeto do BD
    }
);

sequelize.authenticate().then(() => {
    console.log('Conexão com banco de dados relacional estabelecida com sucesso.');
}).catch((error) => {
    console.error('Erro ao se conectar ao banco de dados relacional: ', error);
});

module.exports = sequelize; //exportar
