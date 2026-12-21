import { type Request, type Response } from "express"
import { randomUUID, UUID } from "node:crypto"

type Orcamento = {
    id: UUID,
    cliente: string,
    servico: string,
    valor: number
}

const orcamentos: Orcamento[] = [
    {
        "id": randomUUID(),
        "cliente": "Construtora Silva",
        "servico": "Site institucional",
        "valor": 2500
    },
    {
        "id": randomUUID(),
        "cliente": "Academia Power",
        "servico": "Landing page",
        "valor": 1200
    }
]

export class OrcamentosController {
    static getAll(req: Request, res: Response) {
        return res.status(200).json(orcamentos)
    }

    static getById(req: Request, res: Response) {
        const orcamentoId = req.params.id
        const orcamento = orcamentos.find(orcamento => orcamento.id === orcamentoId)

        if (orcamento === undefined) {
            return res.status(404).json({
                "message": "Nenhum orçamento encontrado"
            })
        }

        return res.status(200).json(orcamento)
    }

    static create(req: Request, res: Response) {
        const { cliente, servico, valor } = req.body ?? {}

        if (typeof cliente !== "string" || !cliente.trim()) {
            return res.status(400).json({
                message: "O campo cliente deve ser uma string não vazia"
            })
        }

        if (typeof servico !== "string" || !servico.trim()) {
            return res.status(400).json({
                message: "O campo serviço deve ser uma string não vazia"
            })
        }

        if (!Number.isFinite(valor) || valor < 0) {
            return res.status(400).json({
                message: "O campo valor deve ser um número não negativo"
            })
        }

        const newOrcamento: Orcamento = {
            id: randomUUID(),
            cliente,
            servico,
            valor
        }

        orcamentos.push(newOrcamento)
        return res.status(201).json(newOrcamento)
    }

    static update(req: Request, res: Response) {
        const orcamentoId = req.params.id
        const orcamento = orcamentos.find(orcamento => orcamento.id === orcamentoId)

        if (orcamento === undefined) {
            return res.status(404).json({
                "message": "Nenhum orçamento encontrado"
            })
        }

        const { cliente, servico, valor } = req.body ?? {}

        if (cliente === undefined && servico === undefined && valor === undefined) {
            return res.status(400).json({
                message: "Informe pelo menos um campo para atualização"
            })
        }

        if (cliente !== undefined && (typeof cliente !== "string" || !cliente.trim())) {
            return res.status(400).json({
                message: "O campo cliente deve ser uma string não vazia"
            })
        }

        if (servico !== undefined && (typeof servico !== "string" || !servico.trim())) {
            return res.status(400).json({
                message: "O campo serviço deve ser uma string não vazia"
            })
        }

        if (valor !== undefined && (!Number.isFinite(valor) || valor < 0)) {
            return res.status(400).json({
                message: "O campo valor deve ser um número não negativo"
            })
        }

        if (cliente !== undefined) {
            orcamento.cliente = cliente
        }

        if (servico !== undefined) {
            orcamento.servico = servico
        }

        if (valor !== undefined) {
            orcamento.valor = valor
        }

        return res.status(200).json(orcamento)
    }

    static delete(req: Request, res: Response) {
        const orcamentoId = req.params.id
        const orcamentoIndex = orcamentos.findIndex(orcamento => orcamento.id === orcamentoId)

        if (orcamentoIndex === -1) {
            return res.status(404).json({
                "message": "Nenhum orçamento encontrado"
            })
        }

        orcamentos.splice(orcamentoIndex, 1)
        return res.status(200).json({
            "message": `Orçamento ${orcamentoId} deletado`
        })
    }
}