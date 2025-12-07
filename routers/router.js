const express = require('express')
const adminController = require('../controllers/adminController')
const router = express.Router()

router.get('/', adminController.pesquisarCliente)
router.get('/clientes', adminController.pesquisarTodosClientes)
router.get('/clientes/:id', adminController.pesquisarClientePorId)
router.post('/cadastrar', adminController.cadastrarClientes)
router.put('/alterar/:id', adminController.alterarCliente)
router.delete('/deletar/:id', adminController.deletarCliente)

module.exports = router