import Link from "next/link";

const sections = [
  {
    href: "/waste-water",
    title: "Waste & Water Management",
    description:
      "A complete, permit-minimizing black water and gray water system for a two-person off-grid yurt.",
    status: "Live",
  },
  {
    href: "/fresh-water",
    title: "Fresh Water System",
    description: "Trailer-hauled storage, rainwater collection, solar water heating, and propane backup.",
    status: "Live",
  },
  {
    href: "/off-grid-power",
    title: "Off-Grid Power",
    description: "Solar, battery, and generator systems sized for yurt living.",
    status: "Live",
  },
  {
    href: "/yurt-construction",
    title: "Yurt Construction",
    description: "Design, materials, DIY build process, and commercial sources for the modern off-grid yurt.",
    status: "Live",
  },
  {
    href: "/yurt-business",
    title: "Starting a Yurt Building Business",
    description: "Wholesale material sourcing, production equipment, shop setup, and startup costs for a yurt manufacturing operation.",
    status: "Live",
  },
  {
    href: "/general",
    title: "General",
    description: "Site selection, structure, insulation, and everything else that doesn't fit a dedicated section.",
    status: "Coming soon",
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#a0704a] mb-4">
        Off-Grid Living Field Guides
      </p>
      <h1 className="text-4xl font-serif mb-6 text-[#3d2b1f]">Super Yurt</h1>
      <p className="text-lg text-[#6b4c36] max-w-2xl mb-12 italic">
        Practical, permit-minimizing systems for temporary off-grid yurt living — one section at a time.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="block bg-white border border-[#3d2b1f]/10 rounded-lg p-6 hover:border-[#a0704a] transition-colors"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#7a9e7e]">
              {section.status}
            </span>
            <h2 className="text-xl font-serif mt-2 mb-2 text-[#3d2b1f]">{section.title}</h2>
            <p className="text-sm text-[#6b4c36]">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
