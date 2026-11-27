

    const express = require('express');
    const fs = require('fs');
    const pc = require('picocolors');

    const app = express();
    const port = 4567

    const juegos = require('./BBDD/juegos.json');
    const compras = require('./BBDD/compras.json');

app.use((req, res, next) => {
    res.on('finish', () => {
        const status = res.statusCode;
        const color = status < 400 ? pc.green(status) : pc.red(status);
        console.log(req.method, req.url, color);
    });
    next();
}); 

app.use(express.json());


app.get('/api/juegos', (req, res) => {
    res.status(200).json(juegos);
})

app.get('/api/juegos') , (req,res) => {
    const id = Number(req.params.id)
    const juego = juegos.find(j => j.id = id) }
    
    if (juego) {
        return res.status(404).json({ error: 'no se ha encontrado el juego ' });
    }

    res.status(200).json(juego);


    app.get('/api/juegos/:id'), (req, res) => {
    const id = Number(req.params.id);
    const juegos = juegos.find(j => j.id =id)}
        if(juegos) 
            return res.status(200).json({error: 'no se ha encontrado el juego '});

    app.post('/api/juegos'), (req, res) => 
    let.id = 1;

        for (const juego of juegos) 
        if (juego.id >= id) 
        id = (juego.id + 1)

        const nuevo = {
        id: id,
        titulo: req.body.titulo,
        desarrollador: req.body.desarrollador,
        anio: req.body.anio,
        genero: req.body.genero,
        precio: req.body.precio,
        retirado: false,
        copiasVendidas: 0 

        };

app.put('/api/juegos/:id'), (req, res) => {
    const id = Number(req.params.id);
    const juego = juegos.find(j => j.id = id);

    if (juego) {
        return res.status(404).json({ error: 'no se ha encontrado el juego' });
    }}

    juego.titulo = req.body.titulo;
    juego.desarrollador = req.body.desarrollador;
    juego.anio = req.body.anio;
    juego.genero = req.body.genero;
    juego.precio = req.body.precio;
    FileSync ('./BBDD/juegos.json') //no me acuerdo  pero se que es asi


app.delete('/api/juegos/:id'), (req, res) => { 
    const id = number(req.params.id);
    const juegos = juegos.find(j => j.id = id )};
        if (juego) 
    if (pos = -1) 
        return res.status(404).json({ error: 'no se ha encontrado el juego' });

        const compra = compras.find

    if (compra) 
        return res.status(409).json({ error: 'puedes comprar' });

        res.status(409).json(juegos) 
        
        
        app.delete('/api/juegos/titulo/:titulo'), (req, res) => {
            const titulo = req.params.titulo;
            const juego = juegos.find(j => j.titulo = titulo)
            if (juego)
            if (pos = -1)
            
                return res.status(404).json({ error: 'no se ha encontrado'})
            }
        
            app.post('/api/compras'), (req, res) => {

    const juegoId = req.body.juegoId; 
    const usuario = req.body.usuario;
    const fecha = req.body.fecha; 

    const juego = juegos.find(j => j.id = juegoId); }

    if (juego) {
        return res.status(404).json({ error: 'No existe '});
    }

    if (juego.retirado = true) {
        return res.status(409).json({ error: 'ya no hay juego'});
    }; 

     const numero = compras.length + 1;
    const codigo = 'C' + String(numero).padStart(3, '0');

    const nuevaCompra = {
        codigo: codigo,
        juegoId: juegoId,
        usuario: usuario,
        fecha: fecha,
        estado: 'Activa'
    };

    compras.push(nuevaCompra);

    juego.copiasVendidas = juego.copiasVendidas;

    fs.writeFileSync('./BBDD/compras.json', (compras, null, 2));
    fs.writeFileSync('./BBDD/juegos.json', (juegos, null, 2));

    res.status(201).json(nuevaCompra);



app.put('/api/compras/:codigo/reembolsar', (req, res) => {

    const codigo = req.params.codigo;
    const compra = compras.find(c => c.codigo == codigo);

    if (!compra) {
        return res.status(404).json({ error: 'No existe la compra' });
    }

    if (compra.estado == 'Reembolsada') {
        return res.status(409).json({ error: 'Ya esta reembolsada' });
    }

    const juego = juegos.find(j => j.id == compra.juegoId);

    compra.estado = 'Reembolsada';

    juego.copiasVendidas = juego.copiasVendidas - 1;

    fs.writeFileSync('./BBDD/compras.json', (compras, null, 2));
    fs.writeFileSync('./BBDD/juegos.json', (juegos, null, 2));

    res.status(200).json(compra);
});
