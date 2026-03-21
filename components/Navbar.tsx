'use client';

type NavbarProps = {
  onOpenWaitlist: () => void;
};

export default function Navbar({ onOpenWaitlist }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <nav className="mx-auto flex h-24 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2 transition hover:opacity-80">
          <span className="flex items-center tracking-wide text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-none">
            <span className="bg-gradient-to-r from-[#ff6a00] to-[#ff4500] bg-clip-text text-transparent">UN</span>
            <span className="text-white">FOUNDERS</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#mystery" className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">Mystery</a>
          <a href="#manifesto" className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">Manifesto</a>
          <a href="#about" className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">About</a>
        </div>

        <button
          onClick={onOpenWaitlist}
          className="rounded-md border border-orange-500/60 bg-gradient-to-r from-[#ff6a00] to-[#ff3c00] px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
        >
          Join the Waitlist
        </button>
      </nav>
    </header>
  );
}
