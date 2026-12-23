import { type Request, type Response } from "express"
import { orcamentosCollection } from "../config/firebase"

type Orcamento = {
    cliente: string,
    servico: string,
    valor: number
}

export class OrcamentosController {
    static async getAll(req: Request, res: Response) {
        const snapshot = await orcamentosCollection.get()
        const orcamentos = snapshot.docs.map(orcamento => {
            return {
                ...orcamento.data(),
                id: orcamento.id
            }
        })

        return res.status(200).json(orcamentos)
    }

    static async getById(req: Request, res: Response) {
        const orcamentoId = String(req.params.id);
        const orcamento = await orcamentosCollection.doc(orcamentoId).get()

        if (!orcamento.exists) {
            return res.status(404).json({
                "message": "Nenhum orçamento encontrado"
            })
        }

        return res.status(200).json({
            ...orcamento.data(),
            id: orcamento.id
        })
    }

    static async create(req: Request, res: Response) {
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
            cliente,
            servico,
            valor
        }

        const savedOrcamento = await orcamentosCollection.add(newOrcamento)
        return res.status(201).json({
            ...newOrcamento,
            id: savedOrcamento.id
        })
    }

    static async update(req: Request, res: Response) {
        const orcamentoId = String(req.params.id)
        const orcamento = await orcamentosCollection.doc(orcamentoId).get()
        
        if (!orcamento.exists) {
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

        const dadosAtualizados: Partial<Orcamento> = {}

        if (cliente !== undefined) {
            dadosAtualizados.cliente = cliente
        }

        if (servico !== undefined) {
            dadosAtualizados.servico = servico
        }

        if (valor !== undefined) {
            dadosAtualizados.valor = valor
        }

        await orcamentosCollection.doc(orcamentoId).update(dadosAtualizados)
        return res.status(200).json({
            ...orcamento.data(),
            ...dadosAtualizados,
            id: orcamento.id
        })
    }

    static async delete(req: Request, res: Response) {
        const orcamentoId = String(req.params.id)
        const orcamento = await orcamentosCollection.doc(orcamentoId).get()
        
        if (!orcamento.exists) {
            return res.status(404).json({
                "message": "Nenhum orçamento encontrado"
            })
        }
        
        await orcamentosCollection.doc(orcamentoId).delete()
        return res.status(200).json({
            "message": `Orçamento ${orcamentoId} deletado`
        })
    }
}