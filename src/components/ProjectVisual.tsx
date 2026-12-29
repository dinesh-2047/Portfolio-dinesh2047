import Image from 'next/image';
import type { ProjectItem } from '@/data/portfolioData';

export function ProjectVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--bg-elevated)]">
      <Image
        src={project.imageUrl}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1280px) 60vw, 800px"
        className="object-cover object-top"
      />
      {project.imageCaption && (
        <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-code text-[10px] text-white">
          {project.imageCaption}
        </span>
      )}
    </div>
  );
}
