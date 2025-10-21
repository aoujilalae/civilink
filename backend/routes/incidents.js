const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// Créer un incident
router.post('/', async (req, res) => {
  const incident = new Incident(req.body);
  await incident.save();
  res.json(incident);
});

// Récupérer tous les incidents
router.get('/', async (req, res) => {
  const incidents = await Incident.find();
  res.json(incidents);
});

// Supprimer un incident
router.delete('/:id', async (req, res) => {
  await Incident.findByIdAndDelete(req.params.id);
  res.json({ message: "Incident supprimé" });
});

module.exports = router;
