"use client";

import { useState } from "react";
import LivreCard from "@/components/LivreCard";

export default function LivreList({ livres }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [dispoSeulement, setDispoSeulement] = useState(false);

  const categories = [
    "Toutes",
    ...new Set(livres.map((livre) => livre.categorie)),
  ];

  const livresAffiches = livres
    .filter((livre) => {
      const terme = recherche.toLowerCase();
      const correspondRecherche =
        livre.titre.toLowerCase().includes(terme) ||
        livre.auteur.toLowerCase().includes(terme);
      const correspondCategorie =
        categorie === "Toutes" || livre.categorie === categorie;
      const correspondDisponibilite =
        !dispoSeulement || livre.disponible;

      return (
        correspondRecherche &&
        correspondCategorie &&
        correspondDisponibilite
      );
    });

  return (
    <>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label" htmlFor="recherche">
            Rechercher
          </label>
          <input
            id="recherche"
            type="search"
            className="form-control"
            placeholder="Titre ou auteur"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label" htmlFor="categorie">
            Catégorie
          </label>
          <select
            id="categorie"
            className="form-select"
            value={categorie}
            onChange={(event) => setCategorie(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center pt-md-4">
          <div className="form-check">
            <input
              id="disponibles"
              type="checkbox"
              className="form-check-input"
              checked={dispoSeulement}
              onChange={(event) => setDispoSeulement(event.target.checked)}
            />
            <label className="form-check-label" htmlFor="disponibles">
              Disponibles
            </label>
          </div>
        </div>
      </div>

      <p>{livresAffiches.length} livre(s)</p>

      {livresAffiches.length === 0 ? (
        <div className="alert alert-info">
          Aucun livre ne correspond à votre recherche.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {livresAffiches.map((livre) => (
            <LivreCard key={livre.id} livre={livre} />
          ))}
        </div>
      )}
    </>
  );
}
