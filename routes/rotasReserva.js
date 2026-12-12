var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

/* GET Cria Reserva. */
router.get('/cria/:id', controllerReserva.cria_get);

/* POST Cria Reserva. */
router.post('/cria/:id', controllerReserva.cria_post);

/* GET Gerenciamento de Reservas. */
router.get('/gerencia', controllerReserva.gerencia);

/* GET Reserva Pendente. */
router.get('/pendente/:id', controllerReserva.pendente);

/* GET Reserva Confirmada. */
router.get('/confirma/:id', controllerReserva.confirma);

/* GET Reserva Cancelada. */
router.get('/cancela/:id', controllerReserva.cancela);

module.exports = router;
