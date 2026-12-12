const { DataTypes, Model } = require('sequelize');
const sequelize = require('./conexaoRelacional.js');

class Participante extends Model { } // classe herdando de 'Model'

Participante.init( // construtor com a definição dos atributos
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false, unique: true },
        telefone: { type: DataTypes.STRING }, // opcional
    },
    { // configurações adicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        createdAt: 'criada_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizada_em', // nome do atributo 'updatedAt'
    },
);

class Espaco extends Model { } // classe herdando de 'Model'

Espaco.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        localizacao: { type: DataTypes.STRING, allowNull: false },
        capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

class Reserva extends Model { } // classe herdando de 'Model'

Reserva.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        data_uso: { type: DataTypes.DATEONLY, allowNull: false },
        periodo: { type: DataTypes.STRING, allowNull: false }, // MANHA, TARDE ou NOITE
        quantidade: { type: DataTypes.INTEGER, allowNull: false },
        status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' }, // PENDENTE, CONFIRMADA ou CANCELADA
        equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false }, // _id do equipamento no MongoDB
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

// Definindo o relacionamento 1:N entre Participante e Reserva
Participante.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Participante, {
    foreignKey: {
        name: 'participante_id',
    },
});

// Definindo o relacionamento 1:N entre Espaco e Reserva
Espaco.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Espaco, {
    foreignKey: {
        name: 'espaco_id',
    },
});

sequelize.sync({ alter: true }).then(() => { // alter: true, para aplicar alterações de código no BD
    console.log('Modelos sincronizados com o banco de dados relacional.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos com o banco de dados relacional: ', error);
});

module.exports = { Participante, Espaco, Reserva };
