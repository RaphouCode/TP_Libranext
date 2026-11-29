import Link from "next/link";
import { notFound } from "next/navigation";
import { getLivre } from "@/lib/api";

export default async function LivrePage({ params }) {
  const { id } = await params;
  const livre = await getLivre(id);

  if (!livre) {
    notFound();
  }

  return (
    <main className="container py-4">
      <nav aria-label="Fil d'Ariane">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/">Accueil</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/livres">Catalogue</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {livre.titre}
          </li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <h1>{livre.titre}</h1>
          <h2 className="h5 text-body-secondary mb-4">{livre.auteur}</h2>
          <p>{livre.resume}</p>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Année : {livre.annee}</li>
            <li className="list-group-item">Catégorie : {livre.categorie}</li>
            <li className="list-group-item">Note : {livre.note} / 5</li>
            <li className="list-group-item d-flex justify-content-between align-items-center">
              Statut
              <span className={`badge ${livre.disponible ? "text-bg-success" : "text-bg-danger"}`}>
                {livre.disponible ? "Disponible" : "Emprunté"}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
