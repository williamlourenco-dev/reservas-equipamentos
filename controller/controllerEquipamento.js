// importação do modelo do Mongoose (não relacional)
const { Equipamento } = require('../model/modelosNaoRelacional.js');

// cria e já exporta a função que será responsável pela consulta ao equipamento
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id)

    const contexto = {
        titulo_pagina: "Detalhes do Equipamento",
        id: equipamento._id.toString(),
        nome: equipamento.nome,
        categoria: equipamento.categoria,
        quantidade_disponivel: equipamento.quantidade_disponivel,
        detalhes: equipamento.detalhes, // pares de chave e valor do campo misto
    }
    // renderiza o arquivo dentro da pasta view
    res.render('detalhesEquipamento', contexto)
}

// cria e já exporta a função que será responsável pela alteração da quantidade disponível
exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id, ['nome', 'quantidade_disponivel'])

    const contexto = {
        titulo_pagina: "Alteração de Quantidade Disponível",
        id: equipamento._id.toString(),
        nome: equipamento.nome,
        quantidade_disponivel: equipamento.quantidade_disponivel,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('alteraQuantidade', contexto)
}

// cria e já exporta a função que será responsável pela alteração da quantidade disponível
exports.altera_post = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    // atualiza apenas a quantidade disponível do equipamento
    await Equipamento.updateOne(
        { _id: id },
        { quantidade_disponivel: Number(req.body.quantidade_disponivel) },
    )
    // redireciona para a tela de detalhes do equipamento
    res.redirect('/equipamento/consulta/' + id)
}

// cria e já exporta a função responsável pelo dashboard de equipamentos
exports.dashboard = async function (req, res) {
    // contagens obtidas por consultas ao banco de dados, utilizando filtros
    const total = await Equipamento.countDocuments({});
    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
    const baixaDisponibilidade = await Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } });
    const disponiveis = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } });
    const audio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
    const video = await Equipamento.countDocuments({ categoria: 'VIDEO' });
    const informatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

    const contexto = {
        titulo_pagina: "Dashboard de Equipamentos",
        total: total,
        indisponiveis: indisponiveis,
        baixaDisponibilidade: baixaDisponibilidade,
        disponiveis: disponiveis,
        audio: audio,
        video: video,
        informatica: informatica,
    };

    res.render('dashboardEquipamentos', contexto);
}
