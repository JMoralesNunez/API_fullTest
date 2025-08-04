const db = require('../database/conection.js')

class CursosController {
    constructor() { 
    }
    get(req, res) {
    res.json({
        msg: 'Consulta de cursos'
    })
}
    getDetails(req, res){
        res.json({
            msg: 'Consulta de un curso'
        })
    }
    post(req, res){
    res.json({
        msg: 'Ingreso de cursos'
    })
}
    update(req, res){
        res.json({
            msg: 'Actualizacion de cursos'
        })
    }
    delete(req, res){
        res.json({
            msg: 'Borrado de cursos'
        })
    }
}

module.exports = new CursosController();