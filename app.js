const express = require('express');
const morgan = require('morgan');
const client = require('prom-client');
const logger = require('./logger');

const app = express();

// Métriques par défaut (CPU, mémoire, etc.) et métriques personnalisées
client.collectDefaultMetrics();

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Nombre total de requetes HTTP',
  labelNames: ['method', 'route', 'status_code']
});

const httpErrorsTotal = new client.Counter({
  name: 'http_errors_total',
  help: "Nombre total de reponses d'erreur (statut 5xx)",
  labelNames: ['route']
});

// Compte chaque requête une fois la réponse envoyée (sauf /metrics)
app.use((req, res, next) => {
  if (req.path === '/metrics') return next();
  res.on('finish', () => {
    const route = req.route ? req.route.path : 'inconnue';
    httpRequestsTotal.inc({ method: req.method, route, status_code: res.statusCode });
    if (res.statusCode >= 500) httpErrorsTotal.inc({ route });
  });
  next();
});

// Les logs d'accès HTTP (morgan) passent par winston : console et fichier
app.use(morgan('combined', {
  skip: (req) => req.path === '/metrics',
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

// Sert à simuler un crash du service (partie C)
app.get('/crash', (req, res) => {
  logger.error('Crash simulé : arrêt du processus');
  res.status(500).send('Crash simulé');
  setTimeout(() => process.exit(1), 100);
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

const port = process.env.PORT || 3000;
app.listen(port, () => logger.info(`API démarrée sur le port ${port}`));