const productosModel= require('../models/productos.model');
function listarproductos( req,res){
const productos=productosModel.obtenerproductos()
res.render('productos',{productos});

}
module.exports={
    listarproductos
};
