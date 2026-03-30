const express = require('express');
const UserRoutes = express.Router();
const db = require('../db');


UserRoutes.get('/', (req,res) => {
    db.query('SELECT * FROM user', (err,results) => {
        if (err) {
            res.status(500).json({ error: 'Erro ao buscar usuários'});
        }else{
            res.json(results);
        }
    });
});

module.exports = UserRoutes;