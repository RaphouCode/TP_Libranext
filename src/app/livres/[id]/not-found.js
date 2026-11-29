import Link from "next/link";

export default function LivreNotFound() {
  return (
    <main className="container py-5 text-center">
      <h1>Livre introuvable</h1>
      <p>Ce livre n&apos;existe pas dans notre catalogue.</p>
      <Link className="btn btn-primary" href="/livres">
        Retour au catalogue
      </Link>
    </main>
  );
}
