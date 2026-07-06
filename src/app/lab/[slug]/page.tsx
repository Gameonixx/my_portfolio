import { EXHIBITIONS } from "@/data/laboratory";
import { notFound } from "next/navigation";
import Link from "next/link";
import LabHero from "@/components/laboratory/LabHero";
import LabOverview from "@/components/laboratory/LabOverview";
import LabGallery from "@/components/laboratory/LabGallery";
import LabPhilosophy from "@/components/laboratory/LabPhilosophy";
import LabTools from "@/components/laboratory/LabTools";
import LabNavigation from "@/components/laboratory/LabNavigation";

export function generateStaticParams() {
  return EXHIBITIONS.map((exhibition) => ({
    slug: exhibition.slug,
  }));
}

export default async function LaboratoryExhibition({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const index = EXHIBITIONS.findIndex(e => e.slug === resolvedParams.slug);
  const exhibition = EXHIBITIONS[index];

  if (!exhibition) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] pb-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 md:pt-12">
        {/* Navigation */}
        <nav className="mb-24">
          <Link 
            href="/" 
            className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors border-b border-transparent hover:border-[var(--accent-red)] pb-1"
          >
            ← Back to Portfolio
          </Link>
        </nav>

        {/* Content */}
        <main>
          <LabHero exhibition={exhibition} index={index} />
          
          <LabOverview content={exhibition.overview} />
          
          <LabGallery items={exhibition.gallery} />
          
          <LabPhilosophy content={exhibition.philosophy} />
          
          <LabTools />
          
          <LabNavigation currentSlug={exhibition.slug} />
        </main>
      </div>
    </div>
  );
}
