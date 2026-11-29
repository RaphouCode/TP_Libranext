import Link from "next/link";

export default function Home() {
  return (
    <main className="container py-5">
      <section className="p-5 bg-white rounded-3 shadow-sm">
        <h1>Bienvenue sur LibraNext</h1>
        <p className="lead">
          Découvrez notre catalogue de livres et consultez leurs fiches détaillées.
        </p>
        <Link className="btn btn-primary" href="/livres">
          Voir le catalogue
        </Link>
      </section>
    </main>
  );
}
