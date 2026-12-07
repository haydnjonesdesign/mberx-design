import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-6 text-center text-foreground">
      <p className="text-xl font-bold text-accent">MberX</p>
      <h1 className="text-3xl font-semibold">Competitions</h1>
      <Link
        href="/competitions/create"
        className="rounded-xl bg-accent px-6 py-3 font-semibold text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Create a competition
      </Link>
    </main>
  );
}
