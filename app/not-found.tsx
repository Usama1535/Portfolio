import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="eyebrow">ERROR 404</p>
      <h1 className="font-display text-4xl text-ghost">This project doesn&apos;t exist.</h1>
      <p className="text-ghost-dim">The page you&apos;re looking for isn&apos;t part of the system.</p>
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </main>
  );
}
