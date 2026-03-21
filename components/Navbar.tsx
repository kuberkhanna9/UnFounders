'use client';

type NavbarProps = {
  onOpenWaitlist: () => void;
};

export default function Navbar({ onOpenWaitlist }: NavbarProps) {
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <nav className="mx-auto flex h-24 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => goTo('hero')} className="flex items-center gap-2 transition hover:opacity-80">
          <span className="flex items-center tracking-wide text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-none">
            <span className="bg-gradient-to-r from-[#ff6a00] to-[#ff4500] bg-clip-text text-transparent">UN</span>
            <span className="text-white">FOUNDERS</span>
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          <button onClick={() => goTo('mystery')} className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">Mystery</button>
          <button onClick={() => goTo('manifesto')} className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">Manifesto</button>
          <button onClick={() => goTo('about')} className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition hover:text-white">About</button>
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
