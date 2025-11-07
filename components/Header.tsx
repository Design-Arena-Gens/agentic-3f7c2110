import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-gray-100">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="Apex Automations" className="h-8 w-8" />
          <span className="font-semibold">Apex Automations</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a href="#solutions" className="hover:text-gray-900">Solutions</a>
          <a href="#industries" className="hover:text-gray-900">Industries</a>
          <a href="#process" className="hover:text-gray-900">Process</a>
          <a href="#about" className="hover:text-gray-900">About</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-outline text-sm">Contact</a>
          <a href="#consult" className="btn btn-primary text-sm">Book a consult</a>
        </div>
      </div>
    </header>
  );
}
