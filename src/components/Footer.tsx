export default function Footer() {
  return (
    <footer className="bg-warm-brown text-primary-foreground py-12 px-4">
      <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-heading text-xl font-bold">🍞 BakeryPro</span>
          <p className="text-sm opacity-80 mt-1">by Clickmasters</p>
        </div>
        <div className="flex gap-6 text-sm opacity-80">
          <a href="#about" className="hover:opacity-100 transition-opacity">About</a>
          <a href="#features" className="hover:opacity-100 transition-opacity">Features</a>
          <a href="#services" className="hover:opacity-100 transition-opacity">Services</a>
          <a href="#contact" className="hover:opacity-100 transition-opacity">Contact</a>
        </div>
        <p className="text-sm opacity-60">© 2026 Clickmasters. All rights reserved.</p>
      </div>
    </footer>
  );
}
