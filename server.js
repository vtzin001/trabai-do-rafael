require("dotenv").config();

const express = require("express");

const sequelize = require("./config/database");

const Veiculo = require("./models/Veiculos");

const app = express();

app.use(express.json());

app.get("/", (req, res)=> {
    res.status(200).json("Página Inicial.")
})

app.post("/veiculos", async(req,res)=>{
    try{
        const { placa, modelo, ano, cor, preco, linkImagem} = req.body;
        //fazer validações com alguns campos.
        //const veiculo = await Veiculo.create(req.body);
        const veiculo = await Veiculo.create({
            placa, modelo, ano, cor, preco, linkImagem
        });
        res.status(201).json({
            mensagem: "Veículo inserido com sucesso",
            veiculo
        })
    }catch(error){
        res.status(500).json({ 
            mensagem:"Erro ao cadastrar veículo", 
            erro: error.message
        }
        )
    }
})

app.get("/veiculos", async(req, res)=>{
    try{
        const veiculos = await Veiculo.findAll();
        res.status(200).json(veiculos);
    }catch(error){
        res.json(500).json(
            {
                mensagem: "Erro ao buscar veículos",
                erro: error.message
            }
        )
    }
})

const PORT = process.env.PORT || 3000;
console.log("Tentando conectar com o banco de dados.")

sequelize.sync().then(
    ()=>{
    app.listen(PORT, ()=>{
        console.log(`Servidor Rodando em: http://localhost:${PORT}`)
    })
}).catch(err => {
    console.log("Erro ao conectar: ", err)
})


/*
npm install sequelize
npm install mysql2
npm install dotenv
*/