import Link from 'next/link';


export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white" dir="ltr" lang="en-GB">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight text-ink">TillMate</Link>
          <nav className="flex gap-4 text-sm"><Link className="text-brand underline-offset-4 hover:underline" href="/privacy">Privacy</Link>
            <Link className="text-brand underline-offset-4 hover:underline" href="/support">Support</Link></nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10 text-[15px] leading-7 text-ink [&_h1]:mb-2 [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ms-5 [&_li]:list-disc [&_p]:my-3">
        {children}
      </main>
    </div>
  );
}
