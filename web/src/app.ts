// @ts-ignore
const express = require('express');

const app = express();
const port = 8000;

app.get('/', (req: any, res: any) => {
  res.send('¡Servidor Web de Miguel funcionando en Docker!');
});

app.listen(port, () => {
  console.log(`Servidor web corriendo en http://localhost:${port}`);
});