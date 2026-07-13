const express = require('express');
const path = require('path');
const app= express();
const productosRoutes=require('./routes/productos.routes');
app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,'views'));
app.use('/',productosRoutes);
app.listen(3000, ()=>{
    console.log('servidor corriendo  en http://localhost:3000')
}

)  