const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  type: String,
  description: String,
  localisation: String,
  statut: { type: String, default: "En attente" },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Incident', incidentSchema);
