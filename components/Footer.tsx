export function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="Apex Automations" className="h-6 w-6" />
          <span>? {new Date().getFullYear()} Apex Automations</span>
        </div>
        <div className="flex items-center gap-6">
          <a className="hover:text-gray-900" href="#">Privacy</a>
          <a className="hover:text-gray-900" href="#">Terms</a>
          <a className="hover:text-gray-900" href="#">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
