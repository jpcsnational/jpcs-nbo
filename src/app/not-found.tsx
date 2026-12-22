import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-bold text-brand">Page Not Found</h1>
      <Link href="/" className="flex min-h-11 items-center underline">
        Go to the Home Page
      </Link>
    </main>
  );
}
