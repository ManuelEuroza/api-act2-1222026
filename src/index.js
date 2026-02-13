const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors'); // Importa el paquete cors   npm install cors

//Configuraciones  servidor
app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2)

app.use(morgan('dev'));
app.use(express.urlencoded({extended:false}));
app.use(express.json());//manejar formato json
app.use(cors());//prmitir conexiones externas

console.log("hola mundo")

app.get('/', (req, res) => {    
    res.json(
        {
            "Title": "Hola mundo"
        }
    );
})



app.post('/triangulo-area', (req, res) => { 

  const {base,altura} = req.body;// se declaran los datos de entrada

  // Validar que se hayan enviado los dos números  que no esten vacio
  if (!base || !altura) {
    return res.status(400).send({ error: 'Faltan números para calcular' });
  }

  // calcular area
  const resultado = base * altura / 2;

  // Enviar el resultado
  res.send({resultado});

  console.log(resultado)
});


//  CUADRADO
app.post('/cuadrado-area', (req, res) => {
  const { lado } = req.body;

  if (!lado) {
    return res.status(400).send({ error: 'Debes enviar "lado"' });
  }

  const resultado = lado * lado;
  res.send({ resultado });
  console.log(resultado);
});

// ---------------- AREA CIRCULO ----------------
app.post('/circulo-area', (req, res) => {
  const { radio } = req.body;

  if (!radio) {
    return res.status(400).send({ error: 'Debes enviar "radio"' });
  }

  const resultado = Math.PI * radio * radio;
  res.send({ resultado });
  console.log(resultado);
});

// ---------------- AREA TRIANGULO ----------------
app.post('/triangulo-area', (req, res) => {
  const { base, altura } = req.body;

  if (!base || !altura) {
    return res.status(400).send({ error: 'Debes enviar "base" y "altura"' });
  }

  const resultado = (base * altura) / 2;
  res.send({ resultado });
  console.log(resultado);
});

// ---------------- PERIMETRO CUADRADO ----------------
app.post('/cuadrado-perimetro', (req, res) => {
  const { lado } = req.body;

  if (!lado) {
    return res.status(400).send({ error: 'Debes enviar "lado"' });
  }

  const resultado = 4 * lado;
  res.send({ resultado });
  console.log(resultado);
});

// ---------------- PERIMETRO CIRCULO ----------------
app.post('/circulo-perimetro', (req, res) => {
  const { radio } = req.body;

  if (!radio) {
    return res.status(400).send({ error: 'Debes enviar "radio"' });
  }

  const resultado = 2 * Math.PI * radio;
  res.send({ resultado });
  console.log(resultado);
});

// ---------------- PERIMETRO RECTANGULO ----------------
app.post('/rectangulo-perimetro', (req, res) => {
  const { base, altura } = req.body;

  if (!base || !altura) {
    return res.status(400).send({ error: 'Debes enviar "base" y "altura"' });
  }

  const resultado = 2 * (base + altura);
  res.send({ resultado });
  console.log(resultado);
});

// Iniciando el servidor
app.listen(app.get('port'), () => {
  console.log(`Server listening on port ${app.get('port')}`);
});