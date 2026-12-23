import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        That URL is not part of this build yet. The generator is still available on the homepage.
      </p>
      <Link href="/" className="mt-4 text-sm font-medium text-brand hover:underline">
        Back to the generator
      </Link>
    </main>
  );
}
