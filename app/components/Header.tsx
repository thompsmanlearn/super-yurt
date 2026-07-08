import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/waste-water", label: "Waste & Water" },
  { href: "/fresh-water", label: "Fresh Water" },
  { href: "/off-grid-power", label: "Off-Grid Power" },
  { href: "/yurt-construction", label: "Yurt Construction" },
  { href: "/yurt-business", label: "Yurt Business" },
  { href: "/general", label: "General" },
];

export default function Header() {
  return (
    <header className="bg-[#3d2b1f] text-[#f5f0e8]">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-lg tracking-wide text-[#d4b483]">
          Super Yurt
        </Link>
        <div className="flex gap-6 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#f5f0e8]/80 hover:text-[#d4b483] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
