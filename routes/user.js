const express = require('express');
const VoltasRoutes = express.Router();
const db = require('../db');


// 1. READ 
UserRoutes.get('/', (req,res) => {
    db.query('SELECT * FROM user', (err,results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao buscar usuários'});
        }else{
            res.json(results);
        }
    });
});
      

// 2. CREATE 
userRoutes.post('/create', (req, res) => {
    const { nome, email, senha } = req.body; 
    db.query('INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)',
    [nome, email, senha], (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao criar usuário' });
        } else {
            res.status(201).json({ id: results.insertId, nome, email});
        }
    });
});
// 3. UPDATE 
Routes.put('/:id', (req, res) => {
    const { id } = req.params; 
    const { nome, email, senha } = req.body; 
    db.query('UPDATE voltas SET tempo = ?, corredores_id = ? WHERE id = ?',
       [nome, email, senha, id], (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao atualzar usuario '});
        } else {
            res.status(201).json({ id, nome, email});
         }
        });
       });

// 4. DELETE 
Routes.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM usuarios WHERE id = ?', [id], (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao deletar usuario.' });
        } else {
            res.status(201).json({ message: 'usuario deletado com sucesso' });
        }
    });
});


Routes.get('/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM usuarios WHERE id = ?', [id], (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao buscar usuario' });
        } else {
            if(results.length ===0) {
            res.status(404).json({ error: 'usuario não encontrado' });
        } else {
            res.status(201).json(results[0]);
        }
    }
    });
});
module.exports = VoltasRoutes;