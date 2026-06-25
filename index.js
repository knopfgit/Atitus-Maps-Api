const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', require('./src/routes/auth'));
app.use('/ws/point', require('./src/routes/points'));

app.get('/', (req, res) => res.json({ status: 'API funcionando!' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));