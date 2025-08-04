const db = require('../database/conection.js')

class ClientController {
    constructor() {
    }
    get(req, res) {
        try {
            db.query(`SELECT * FROM clients;`,
                (err, rows) => {
                    if (err) {
                        throw err
                    } else {
                        res.json(rows)
                    }
                }
            )
        } catch (error) {
            throw error
        }
    }
    getDetails(req, res) {
        const { id } = req.params;
        try {
            db.query(`SELECT * FROM clients WHERE id_client = ?;`,
                [id], 
                (err, rows) => {
                    if (err) {
                        throw err
                    } else {
                        res.json(rows)
                    }
                }
            )
        } catch (error) {
            throw error
        }
    }
    post(req, res) {
        try {
            const { name, email, phone } = req.body;
            db.query(`INSERT INTO clients
                    (client_name, client_email, client_phone)
                    VALUES(?, ?, ?);`,
                [name, email, phone], 
            (err, rows)=>{
                if (err) {
                    throw err.message
                } else {
                    res.json({ message: 'Cliente agregado correctamente', data: rows });
                }
            })
        } catch (error) {
            throw error
        }
    }
    update(req, res) {
        const { id } = req.params;
        try {
            const { name, email, phone } = req.body;
            db.query(`UPDATE clients SET client_name=?,
                        client_email=?,
                        client_phone=?
                        WHERE id_client=?;`,
                        [name, email, phone, id],
                        (err, data)=>{
                        if (err) {
                            throw err
                        } else {
                            res.json(data)
                        }
                    })
        } catch (error) {
            throw error
        }
    }
    delete(req, res) {
        const { id } = req.params;
        try {
            db.query(`DELETE FROM clients WHERE id_client=?;`,
                        [id],
                        (err, data)=>{
                        if (err) {
                            throw err
                        } else {
                            res.json(data)
                        }
                    })
        } catch (error) {
            throw error
        }
    }
}

module.exports = new ClientController();