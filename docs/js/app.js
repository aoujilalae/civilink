document.addEventListener("DOMContentLoaded", () => {
  // Page de déclaration
  const form = document.getElementById("incidentForm");
  if (form) {
    form.addEventListener("submit", async (e) => { // ajouter async ici
      e.preventDefault();
      const type = document.getElementById("type").value;
      const description = document.getElementById("description").value;
      const localisation = document.getElementById("localisation").value;

      try {
        await fetch("http://localhost:5000/api/incidents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type, description, localisation })
        });

        alert("✅ Incident soumis avec succès !");
        form.reset();
      } catch (error) {
        console.error("Erreur lors de l'ajout de l'incident :", error);
      }
    });
  }

  // Page admin
  const table = document.getElementById("incidentTable");
  if (table) {
    const tbody = table.querySelector("tbody");
    tbody.innerHTML = "";

    // Récupérer les incidents depuis le serveur
    fetch("http://localhost:5000/api/incidents")
      .then(res => res.json())
      .then(incidents => {
        incidents.forEach((incident) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td>${incident.id}</td>
            <td>${incident.type}</td>
            <td>${incident.description}</td>
            <td>${incident.localisation}</td>
            <td>${incident.statut || "En attente"}</td>
            <td><button onclick="deleteIncident(${incident.id})">Supprimer</button></td>
          `;
          tbody.appendChild(tr);
        });
      })
      .catch(error => console.error("Erreur lors du chargement des incidents :", error));
  }
});

// Supprimer un incident
async function deleteIncident(id) {
  try {
    await fetch(`http://localhost:5000/api/incidents/${id}`, {
      method: "DELETE"
    });
    alert("🗑️ Incident supprimé !");
    location.reload();
  } catch (error) {
    console.error("Erreur lors de la suppression :", error);
  }
}