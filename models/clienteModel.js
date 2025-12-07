const { DataTypes } = require('sequelize')
const conexao = require('../config/dbConfig')

const Clientes = conexao.define('clientes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codigo: {
        type: DataTypes.INTEGER,
    },
    cpf_cnpj: {
        type: DataTypes.STRING
    },
    data_emissao: {
        type: DataTypes.DATE
    },
    status: {
        type: DataTypes.ENUM('Ativo', 'Inativo'),
        allowNull: false
    },
    razao_social: {
        type: DataTypes.STRING
    },
    nome_fantasia: {
        type: DataTypes.STRING
    },
    cep: {
        type: DataTypes.STRING
    },
    rua: {
        type: DataTypes.STRING
    },
    cidade: {
        type: DataTypes.STRING
    },
    bairro: {
        type: DataTypes.STRING
    },
    estado: {
        type: DataTypes.STRING
    },
    telefone1: {
        type: DataTypes.STRING
    },
    telefone2: {
        type: DataTypes.STRING
    },
    fax: {
        type: DataTypes.STRING
    },
    rg: {
        type: DataTypes.STRING
    },
    inscricao_estadual: {
        type: DataTypes.STRING
    },
    inscricao_municipal: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    }
   
})

Clientes.sync()

module.exports = Clientes