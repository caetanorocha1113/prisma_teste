import express from "express";
import { prisma } from "./lib/prisma.ts";
import cors from "cors"

const app = express();
const PORT = 3000;
app.use(express.json())
app.use(cors())

app.listen(PORT, () =>{
    console.log("API subida")
})


app.post('/post', async (req, res) =>{
    const {id, nome, categoria, quantidade} = req.body;
    try {
        const produto = await prisma.Produtos.create({
        data:{
            nome,
            categoria,
            quantidade
        }
    });
    res.json("criado", produto)
    } catch (error){
        console.log(error);
        res.status(400).json({ error: "Erro ao criar post."});
    }
});

app.get("/produtos", async (req, res) =>{

    try {
        const itens = await prisma.Produtos.findMany();
        res.json(itens)
    } catch (error){
        res.status(500).json({error: "erro"})
    }

});