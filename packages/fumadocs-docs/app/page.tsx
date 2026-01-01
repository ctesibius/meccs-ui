import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Welcome to meccs-ui Docs</h1>
      <p className="text-muted-foreground mb-8">
        Documentation powered by Fumadocs
      </p>
      <Link
        href="/docs"
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
      >
        Go to Documentation
      </Link>
    </div>
  );
}

