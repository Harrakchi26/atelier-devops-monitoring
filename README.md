# Atelier 7 – Mise en place d'un système de monitoring avec Docker

## 1. Présentation du projet

Ce projet consiste à mettre en place un système de supervision et de monitoring d'une application web développée avec Node.js et Express.

L'objectif est de suivre l'état de fonctionnement de l'application, de collecter ses métriques, de consulter ses logs et de détecter certaines anomalies.

## 2. Architecture du projet

Le projet repose sur plusieurs services exécutés avec Docker Compose :

- **Node.js / Express** : application web exposant plusieurs routes et des métriques.
- **MongoDB** : service de base de données.
- **Prometheus** : collecte les métriques de l'application à intervalles réguliers.
- **Grafana** : permet de visualiser les métriques à travers un tableau de bord.

## 3. Technologies utilisées

- Node.js
- Express.js
- MongoDB
- Docker et Docker Compose
- Prometheus
- Grafana
- Winston et Morgan
- prom-client

## 4. Fonctionnalités réalisées

### Gestion des logs
- Utilisation de Winston pour enregistrer les logs de l'application.
- Utilisation de Morgan pour suivre les requêtes HTTP.
- Enregistrement des logs dans un fichier `logs/app.log`.
- Conservation des logs grâce à un volume Docker.

### Collecte des métriques
L'application expose une route `/metrics` qui permet à Prometheus de récupérer les données de supervision.

Les métriques suivies comprennent notamment :
- Le nombre total de requêtes HTTP.
- Le nombre de requêtes en erreur.
- L'activité de l'application.

Prometheus collecte les métriques toutes les 5 secondes.

### Visualisation avec Grafana
Un tableau de bord Grafana permet de suivre :
- L'état de disponibilité de l'API.
- Le nombre de requêtes par minute.
- Le pourcentage d'erreurs.
- L'utilisation de la mémoire.

### Gestion des alertes
Deux règles d'alerte ont été configurées :
- `ServiceDown` : détecte lorsque le service n'est plus disponible.
- `HighErrorRate` : détecte un taux d'erreurs supérieur au seuil configuré de 30 %.

### Simulation d'une panne
Une route `/crash` a été utilisée pour simuler une panne de l'application.

Après cette simulation :
- Le conteneur de l'application s'arrête.
- Prometheus détecte que le service n'est plus disponible.
- Grafana affiche l'état du service comme indisponible.

Le redémarrage du service permet de rétablir son fonctionnement.

## 5. Routes de l'application

| Route | Description |
|---|---|
| `/` | Page principale de l'application |
| `/health` | Vérification de l'état de l'application |
| `/error` | Simulation d'une erreur HTTP |
| `/metrics` | Exposition des métriques pour Prometheus |
| `/crash` | Simulation d'une panne |

## 6. Lancement du projet

Pour lancer les services avec Docker Compose :

```bash
docker compose up -d --build
```

Pour vérifier l'état des conteneurs :

```bash
docker compose ps
```

Pour consulter les logs :

```bash
docker compose logs -f
```

Pour arrêter les services :

```bash
docker compose down
```

## 7. Conclusion

Cet atelier m'a permis de mettre en pratique la conteneurisation avec Docker, la collecte des métriques avec Prometheus, la visualisation avec Grafana ainsi que la gestion des logs et des alertes.

Le projet montre comment surveiller une application, détecter une panne et observer son rétablissement.
