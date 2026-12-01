const express = require('express');
const morgan = require('morgan');
const logger = require('./logger');

const app = express();

// Les logs d'accès HTTP (morgan) passent par winston : console et fichier
app.use(morgan('combined', {
  stream: { write: (message) => logger.info(message.trim()) }
}));

app.get('/', (req, res) => {
  logger.info("Page d'accueil appelée");
  res.send('API Node.js en marche');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/error', (req, res) => {
  logger.error('Simulated error');
  res.status(500).send('Error');
});

const port = process.env.PORT || 3000;
app.listen(port, () => logger.info(`API démarrée sur le port ${port}`));