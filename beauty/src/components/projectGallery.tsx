import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CaseStudy } from './data/caseStudiesData';

const control = 'grid size-11 shrink-0 place-items-center rounded bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline-white';

const ProjectGallery = ({ project, onClose }: { project: CaseStudy; onClose: () => void }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { images, title } = project;
  const image = images[index];
  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#141414] text-white"
    >
      <div className="flex h-full flex-col gap-4 p-4 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-semibold">{title}</h2>
          <button type="button" aria-label="Close gallery" onClick={() => dialogRef.current?.close()} className={control}>
            <X size={22} aria-hidden />
          </button>
        </div>
        <img key={image.url} src={image.url} alt={image.caption} className="min-h-0 w-full flex-1 object-contain" />
        <div className="flex items-center justify-between gap-4">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={control}>
            <ChevronLeft size={22} aria-hidden />
          </button>
          <p aria-live="polite" className="text-center text-[15px] leading-snug">
            {image.caption}
            <span className="mt-1 block text-[13px] text-white/70">{index + 1} of {images.length}</span>
          </p>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={control}>
            <ChevronRight size={22} aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectGallery;
