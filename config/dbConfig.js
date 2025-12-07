const sequelize = require('sequelize')

const conexao = new sequelize('defaultdb', 'avnadmin','AVNS_i1kBGmKcLoMwiPIVISr', {
    host:'mysql-1c35c7db-sandrounib-f436.c.aivencloud.com',
    port:'24867',
    dialect:'mysql',
    dialectOptions:{
        ssl:{
            require:true,
            rejectUnauthorized:false
        }
    },
    logging:false
})

async function TestarConexao(params) {
    try {
        await conexao.authenticate()
        console.log('Banco conectado com sucesso')
    } catch (err) {
        console.log('Erro ao conectar no banco de dados')        
    }    
}

TestarConexao()

module.exports = conexao