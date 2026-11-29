import { NextResponse } from "next/server";
import livres from "@/data/livres.json";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const categorie = searchParams.get("categorie");

  const resultat = categorie
    ? livres.filter((livre) => livre.categorie === categorie)
    : livres;

  return NextResponse.json(resultat);
}
