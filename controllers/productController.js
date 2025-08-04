const db = require('../database/conection.js')

class ProductController {
    constructor() {
    }
    get(req, res) {
        try {
            db.query(`SELECT * FROM products;`,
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
            db.query(`SELECT * FROM products WHERE id_product = ?;`,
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
        const { name, category, price, stock } = req.body;
        try {
            db.query(`INSERT INTO products
                    (product_name, category, unit_price, stock)
                    VALUES(?, ?, ?, ?);`,
                [name, category, price, stock],
                (err, rows) => {
                    if (err) {
                        throw err.message
                    } else {
                        res.json({ message: 'Producto agregado correctamente', data: rows });
                    }
                })
        } catch (error) {
            throw error
        }
    }
    update(req, res) {
        const { id } = req.params;
        try {
            db.query(`UPDATE products SET 
                        product_name=?,
                        category=?,
                        unit_price=?,
                        stock=?
                        WHERE id_product=?;`,
                [id],
                (err, data) => {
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
            db.query(`DELETE FROM products WHERE id_product=?;`,
                [id],
                (err, data) => {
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

module.exports = new ProductController();