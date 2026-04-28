const Paciente = require('../models/Paciente')

const cadastrar = async (req,res) => {
    const valores = req.body
    
    try{
        await Paciente.create(valores)
        res.status(201).json({message: "Dados do paciente cadastrados com sucesso!"})
    }catch(err){
        res.status(500).json({message: 'Não foi possível cadastrar os dados do paciente!'})
    }
}

const listar = async (req,res) => {
    try{
        const pacientes = await Paciente.findAll()
        res.status(201).json(pacientes)
    }catch(err){
        res.status(500).json({message: 'Não foi possível listar os dados dos pacientes!'})
    }
}

const consultar = async (req,res) => {
    const id = req.params.id
    console.log(id)
    try{
        const dado = await Paciente.findOne({ where: {codPaciente: id}})
        if(!dado){
           res.status(404).json({message: 'paciente não encontrado!'})
        }else{
            res.status(200).json(dado)
        }
    }catch(err){
            res.status(500).json({message: 'erro ao consultar o paciente!'})
            console.error('erro ao consultar o paciente!',err)
    }
}

const apagar = async(req,res) => {
    const id = req.params.id
    console.log(id)
    try{
        const dado = await Paciente.findOne({ where: {codPaciente: id}})
        if(!dado){
           res.status(404).json({message: 'paciente não encontrado!'})
        }else{
            await Paciente.destroy({ where: {codPaciente: id}})
            // await Paciente.destroy(dado)
            res.status(200).json({message: 'paciente excluido com sucesso!'})
        }
    }catch(err){
            res.status(500).json({message: 'erro ao consultar o paciente!'})
            console.error('erro ao consultar o paciente!',err)
    }
}

module.exports = { cadastrar, listar, consultar, apagar }