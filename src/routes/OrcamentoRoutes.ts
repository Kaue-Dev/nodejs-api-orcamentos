import express from "express";
import { OrcamentosController } from "../controllers/OrcamentoController";

export const orcamentosRoute = express.Router();

orcamentosRoute.get("/orcamentos", OrcamentosController.getAll)

orcamentosRoute.get("/orcamentos/:id", OrcamentosController.getById)

orcamentosRoute.post("/orcamentos", OrcamentosController.create)

orcamentosRoute.put("/orcamentos/:id", OrcamentosController.update)

orcamentosRoute.delete("/orcamentos/:id", OrcamentosController.delete)