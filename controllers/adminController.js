const ClientesModels = require('../models/clienteModel')

class adminController {

    static async cadastrarClientes(req, res) {
        try {
            const {
                codigo,
                cpf_cnpj,
                data_emissao,
                status,
                razao_social,
                nome_fantasia,
                cep,
                rua,
                cidade,
                bairro,
                estado,
                telefone1,
                telefone2,
                fax,
                rg,
                inscricao_estadual,
                inscricao_municipal,
                email

            } = req.body

            const novoCliente = await ClientesModels.create(
                {
                    codigo,
                    cpf_cnpj,
                    data_emissao,
                    status,
                    razao_social,
                    nome_fantasia,
                    cep,
                    rua,
                    cidade,
                    bairro,
                    estado,
                    telefone1,
                    telefone2,
                    fax,
                    rg,
                    inscricao_estadual,
                    inscricao_municipal,
                    email
                })
            res.json({ message: "Cliente cadastrado com sucesso", dados: novoCliente })

        } catch (error) {
            res.json({ message: "Não foi possível cadastrar o cliente" })
        }
    }

    static async alterarCliente(req, res) {
        try {
            const id = req.params.id
            const novoCliente = req.body
            const clienteSelecionado = await ClientesModels.findByPk(id)
            const clienteAlterado = await clienteSelecionado.update(novoCliente)

            res.json({ message: "Cliente alterado com sucesso", dados: clienteAlterado })

        } catch (err) {
            res.json({ message: "Não foi possível alterar o cliente" })
        }
    }

    static async deletarCliente(req, res) {
        try {
            const id = req.params.id
            const clienteSelecionado = await ClientesModels.findByPk(id)
            await clienteSelecionado.destroy()

            res.json({ message: "Cliente deletado com sucesso" })

        } catch (err) {
            res.json({ message: "Não foi possível deletar o cliente" })
        }
    }

    static async pesquisarCliente(req, res) {
        try {
            const { id } = req.params;

            if (id) {
                const cliente = await ClientesModels.findByPk(id);
                if (!cliente) {
                    return res.json({ message: "Cliente não encontrado" });
                }
                return res.json(cliente);

            } else {
                const clientes = await ClientesModels.findAll();
                return res.json(clientes);
            }
        } catch (err) {
            console.error(err);
            res.json({ message: "Erro ao pesquisar cliente" });
        }
    }

    static async pesquisarTodosClientes(req, res) {
        try {
            const clientes = await ClientesModels.findAll()
            res.json(clientes)
        } catch (err) {
            console.error(err)
            res.json({ message: "Erro ao pesquisar todos clientes" })
        }
    }

    static async pesquisarClientePorId(req, res) {
        try {
            const { id } = req.params
            const cliente = await ClientesModels.findByPk(id)

            if (!cliente) {
                return res.json({ message: "Cliente não encontrado" })
            }
            res.json(cliente)
        } catch (err) {
            console.error(err)
            res.json({ message: "Erro ao pesquisar cliente por id" })
        }
    }
}

module.exports = adminController