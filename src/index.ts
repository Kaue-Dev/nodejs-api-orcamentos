import express, { type Request, type Response } from "express"
import { orcamentosRoute } from "./routes/OrcamentoRoutes";

const app = express();
const PORT = 3000;

const routes = (app: express.Express) => {
    app.use(express.json());
    app.use(orcamentosRoute);
}

routes(app);

app.get("/", (req: Request, res: Response) => {
    res.send("Você está na rota /")
})

app.get("/status", (req: Request, res: Response) => {
    res.status(200).json({
        "status": "Online",
        "message": "API de orçamentos funcionando",
        "version": "1.0.0"
    })
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})