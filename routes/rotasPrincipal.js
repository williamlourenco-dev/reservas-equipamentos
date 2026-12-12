var express = require('express');
var router = express.Router();
var controllerPrincipal = require('../controller/controllerPrincipal.js')

/* GET home page. */
router.get('/', controllerPrincipal.tela_principal);

/* POST home page (pesquisa por nome). */
router.post('/', controllerPrincipal.tela_principal);

/* GET Povoar Bancos de Dados. */
router.get('/criadados', controllerPrincipal.cria_dados);

module.exports = router;
