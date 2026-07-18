import express from 'express';

const app = express();

//porta do servidor
const PORT = 3000;

//permitir requisição em json
app.use(express.json());

//array
let funcionarios = [
    {id: 1, nome: 'Nome Silva'},
    {id: 2, nome: 'Nome Souza'},
    {id: 3, nome: 'Nome Oliveira'}
];

//rota GET
app.get('/funcionarios', (req,res) =>{
    res.json(funcionarios);
});

//rota POST
app.post('/funcionarios', (req,res) =>{
    const novoFuncionario = req.body; //le o corpo da requisição
    novoFuncionario.id = funcionarios.length +1; //cria um ID incremental
    funcionarios.push(novoFuncionario); //adiciona uma nova tarefa ao array
    res.status(201).json(novoFuncionario);// retorna a nova tarefa com status 201 criado
});

//rota PUT
app.put('/funcionarios/:id', (req,res) =>{
    const id = parseInt (req.params.id); //le o id da url
    const index = tarefas.findIndex (t => t.id === id);//encontra a posição da tarefa no array
    if(index !== -1){
        tarefas[index] = req.body;//substitui os dados antigos pelos novos  
        res.json(tarefas[index]); //retorna a tarefa atualizada
    } else {
        res.status(404).json({mensagem: 'Tarefa não encontrada'});//caso o id nao exista
    }
});

//rota DELETE
app.delete('/funcionarios/ :id', (req, res) => {
    const id = parseInt(req.params.id); //le a id da url
    tarefas = tarefas.filter (t => t.id !== id);//remova a tarefa com aquela id
    res.json({mensagem: 'Tarefa removida com sucesso'});  // confirma a exclusão  
});

//iniciando o servidor
app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:3000/funcionarios');
});