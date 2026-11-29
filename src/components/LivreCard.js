import Link from "next/link";

export default function LivreCard({ livre }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <span className="badge text-bg-secondary mb-2">
            {livre.categorie}
          </span>
          <h2 className="card-title h5">{livre.titre}</h2>
          <h3 className="card-subtitle text-body-secondary h6">
            {livre.auteur} · {livre.annee}
          </h3>
        </div>
        <div className="card-footer d-flex justify-content-between align-items-center">
          <span className={`badge ${livre.disponible ? "text-bg-success" : "text-bg-danger"}`}>
            {livre.disponible ? "Disponible" : "Emprunté"}
          </span>
          <Link className="btn btn-sm btn-primary" href={`/livres/${livre.id}`}>
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
}
