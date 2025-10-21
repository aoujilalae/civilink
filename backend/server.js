const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Importer les routes
const incidentsRoutes = require('./routes/incidents');
const usersRoutes = require('./routes/users');

app.use('/api/incidents', incidentsRoutes);
app.use('/api/users', usersRoutes);

// Connexion à MongoDB
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("❌ Erreur : MONGO_URI non défini dans les variables d'environnement");
  process.exit(1);
}

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch(err => console.error("❌ Erreur MongoDB :", err));

// Définir le port pour cloud ou local
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));

