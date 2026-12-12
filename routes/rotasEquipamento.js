var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js')

/* GET Consulta Equipamento. */
router.get('/consulta/:id', controllerEquipamento.consulta);

/* GET Altera Quantidade do Equipamento. */
router.get('/altera/:id', controllerEquipamento.altera_get);

/* POST Altera Quantidade do Equipamento. */
router.post('/altera/:id', controllerEquipamento.altera_post);

/* GET Dashboard de Equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

module.exports = router;
