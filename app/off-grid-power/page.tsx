import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Super Yurt — Off-Grid Power",
};

export default function OffGridPowerPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
      <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#a0704a] mb-4">
        Coming Soon
      </p>
      <h1 className="text-3xl font-serif text-[#3d2b1f] mb-4">Off-Grid Power</h1>
      <p className="text-[#6b4c36]">
        Solar, battery, and generator sizing for yurt living — field guide in progress.
      </p>
    </div>
  );
}
