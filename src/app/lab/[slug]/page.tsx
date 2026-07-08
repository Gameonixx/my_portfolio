import { EXHIBITIONS } from "@/data/laboratory";
import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "fs";
import path from "path";
import MinimalLabGallery from "@/components/laboratory/MinimalLabGallery";

export function generateStaticParams() {
  return EXHIBITIONS.map((exhibition) => ({
    slug: exhibition.slug,
  }));
}

export default async function LaboratoryExhibition({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const exhibition = EXHIBITIONS.find(e => e.slug === resolvedParams.slug);

  if (!exhibition) {
    notFound();
  }

  const imagesDir = path.join(process.cwd(), "public", "images", "projects", "designs", resolvedParams.slug);
  let availableImages: string[] = [];
  let heroFile: string | null = null;
  const validExtensions = ['.png', '.jpg', '.jpeg', '.webp'];

  try {
    const files = fs.readdirSync(imagesDir);
    
    // Find hero image
    const foundHero = files.find(f => f.startsWith("hero.") && validExtensions.some(ext => f.endsWith(ext)));
    if (foundHero) {
      heroFile = foundHero;
    }

    // Find gallery images
    availableImages = files
      .filter(f => f.startsWith("gallery-") && validExtensions.some(ext => f.endsWith(ext)))
      .sort((a, b) => {
        const numA = parseInt(a.replace(/\D/g, ""));
        const numB = parseInt(b.replace(/\D/g, ""));
        return numA - numB;
      });
  } catch (e) {
    // Directory might not exist yet
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 md:pt-12">
        {/* Navigation */}
        <nav className="mb-12 md:mb-24">
          <Link 
            href="/" 
            className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors border-b border-transparent hover:border-[var(--accent-red)] pb-1"
          >
            ← Back to Portfolio
          </Link>
        </nav>

        {/* Content */}
        <MinimalLabGallery exhibition={exhibition} slug={resolvedParams.slug} images={availableImages} heroFile={heroFile} />
      </div>
    </div>
  );
}
