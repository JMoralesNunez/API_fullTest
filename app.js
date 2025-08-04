const express = require('express')
const cors = require('cors')
const app = express()
const clientRoutes = require('./views/clientRoutes.js')
const productRoutes = require('./views/productRoutes.js')

app.use(express.json());
app.use(cors());

app.get('/', (req,res)=>{
    res.json('Todo funcionando')
})

app.use('/clientes', clientRoutes)
app.use('/productos', productRoutes)

app.listen(3000, () =>{
    console.log("corriendo en servidor: http://localhost:3000/");
})

