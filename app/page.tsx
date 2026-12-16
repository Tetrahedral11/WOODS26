import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-mist text-clay px-6">
      <Image src="/woods-logo.svg" alt="" width={56} height={118} priority className="mb-8 opacity-90" />
      <Image src="/woods-wordmark-clay.svg" alt="WOODS" width={200} height={30} priority />
      <p className="mt-5 mb-12 text-xs uppercase tracking-[0.35em] text-black/45">Café · Restaurant</p>
      <Link
        href="/menu"
        className="rounded-full bg-clay text-mist px-10 py-3.5 text-xs uppercase tracking-[0.3em] shadow-[0_8px_24px_-10px_rgba(94,75,64,0.6)] hover:bg-black transition-colors duration-200"
      >
        Menu
      </Link>
      <div className="mt-16 h-px w-16 bg-driftwood" />
    </main>
  );
}
