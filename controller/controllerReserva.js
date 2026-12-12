// importação dos operadores e modelos do Sequelize (relacional) e do Mongoose (não relacional)
const { Op } = require('sequelize');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacional.js');
const { Equipamento } = require('../model/modelosNaoRelacional.js');

// email do participante que simula o usuário autenticado (cadastrado no povoamento)
const EMAIL_USUARIO = 'ana.martins@email.com.br';

// função auxiliar para exibir a data de uso (DATEONLY, sem horário) no formato dd/mm/aaaa
function formataDataUso(data_uso) {
    // o fuso UTC evita que a data seja exibida um dia antes no horário de Brasília
    return new Date(data_uso).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

// cria e já exporta a função que será responsável pela criação de reserva
exports.cria_get = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id, ['nome', 'categoria', 'quantidade_disponivel'])
    const espacos = await Espaco.findAll();

    const contexto = {
        titulo_pagina: "Realização de Reserva",
        id: equipamento._id.toString(),
        nome: equipamento.nome,
        categoria: equipamento.categoria,
        quantidade_disponivel: equipamento.quantidade_disponivel,
        disponivel: equipamento.quantidade_disponivel > 0,
        espacos: espacos.map((e) => e.dataValues),
    }
    // renderiza o arquivo dentro da pasta view
    res.render('realizaReserva', contexto);
}

// cria e já exporta a função que será responsável pela criação de reserva
exports.cria_post = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id, ['nome'])

    // localiza o participante que simula o usuário autenticado pelo email
    const participante = await Participante.findOne({ where: { email: EMAIL_USUARIO } });

    // cria a reserva
    const nova_reserva = {
        data_uso: req.body.data_uso,
        periodo: req.body.periodo,
        quantidade: Number(req.body.quantidade),
        equipamento_mongodb_id: equipamento._id.toString(),
        participante_id: participante.id,
        espaco_id: Number(req.body.espaco_id),
        // não precisamos passar o campo 'status' por ter valor padrão (PENDENTE)
    }
    const reserva = await Reserva.create(nova_reserva);
    const espaco = await reserva.getEspaco();

    const contexto = {
        titulo_pagina: "Reserva Realizada",
        participante: participante.nome,
        equipamento: equipamento.nome,
        espaco: espaco.nome,
        data_uso: formataDataUso(reserva.data_uso),
        periodo: reserva.periodo,
        quantidade: reserva.quantidade,
        status: reserva.status,
    }
    // renderiza a tela de confirmação da reserva
    res.render('confirmaReserva', contexto);
}

// cria e já exporta a função responsável pelo gerenciamento de reservas
exports.gerencia = async function (req, res) {
    // reservas com status PENDENTE, CONFIRMADA ou CANCELADA
    const reservas = await Reserva.findAll({
        where: {
            status: { [Op.in]: ['PENDENTE', 'CONFIRMADA', 'CANCELADA'] },
        },
    });
    // ordena pela data de criação, da mais recente para a mais antiga
    reservas.sort((a, b) => b.criada_em - a.criada_em);

    const listaReservas = [];
    for (const reserva of reservas) {
        // relacionamentos no Sequelize e equipamento no MongoDB pelo identificador armazenado
        const participante = await reserva.getParticipante();
        const espaco = await reserva.getEspaco();
        const equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id, ['nome']);
        listaReservas.push({
            id: reserva.id,
            criada_em: reserva.criada_em.toLocaleDateString('pt-BR'),
            participante: participante.nome,
            espaco: espaco.nome,
            equipamento: equipamento ? equipamento.nome : '',
            data_uso: formataDataUso(reserva.data_uso),
            periodo: reserva.periodo,
            quantidade: reserva.quantidade,
            status: reserva.status,
            atualizada_em: reserva.atualizada_em.toLocaleDateString('pt-BR'),
        });
    }

    // quantidade de reservas por espaço, incluindo espaços sem reservas
    const espacos = await Espaco.findAll();
    const reservasPorEspaco = [];
    for (const espaco of espacos) {
        const quantidade = await espaco.countReservas();
        reservasPorEspaco.push({
            nome: espaco.nome,
            quantidade: quantidade,
        });
    }

    const contexto = {
        titulo_pagina: "Gerenciamento de Reservas",
        reservas: listaReservas,
        reservasPorEspaco: reservasPorEspaco,
    };

    res.render('gerenciaReservas', contexto);
}

// função auxiliar para atualizar o status da reserva
async function alteraStatus(id, status) {
    await Reserva.update(
        { status: status },
        { where: { id: id } },
    );
}

// cria e já exporta a função que será responsável por marcar a reserva como pendente
exports.pendente = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await alteraStatus(id, 'PENDENTE');
    // redireciona para a tela de gerenciamento de reservas
    res.redirect('/reserva/gerencia');
}

// cria e já exporta a função que será responsável por marcar a reserva como confirmada
exports.confirma = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await alteraStatus(id, 'CONFIRMADA');
    // redireciona para a tela de gerenciamento de reservas
    res.redirect('/reserva/gerencia');
}

// cria e já exporta a função que será responsável por marcar a reserva como cancelada
exports.cancela = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    await alteraStatus(id, 'CANCELADA');
    // redireciona para a tela de gerenciamento de reservas
    res.redirect('/reserva/gerencia');
}
