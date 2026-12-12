import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Maximize2 } from 'lucide-react';
import type { BimProject } from '../types/site';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxModalProps {
  project: BimProject | null;
  onClose: () => void;
}

export const ProjectLightboxModal: React.FC<ProjectLightboxModalProps> = ({
  project,
  onClose,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [fullscreenLightbox, setFullscreenLightbox] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setFullscreenLightbox(false);
  }, [project?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') {
        if (fullscreenLightbox) setFullscreenLightbox(false);
        else onClose();
      } else if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % project.gallery.length);
      } else if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveImageIdx((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, fullscreenLightbox, onClose]);

  if (!project) return null;

  const images = project.gallery.length
    ? project.gallery
    : [{ url: '', alt: project.title }];
  const currentImg = images[activeImageIdx] || images[0];

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        onClick={onClose}
      >
        <div
          className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#16181D] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Gallery Header & Lightbox Trigger */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#101114]">
            <ResilientImage
              src={currentImg.url}
              alt={currentImg.alt}
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#101114]/85 text-white hover:bg-[#272B32] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setFullscreenLightbox(true)}
              aria-label="Open image lightbox"
              className="absolute bottom-3 right-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/20 bg-[#101114]/85 px-3 py-1.5 text-xs font-medium text-white hover:border-[#C9A34A] cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#C9A34A]" aria-hidden="true" />
              <span>Enlarge Image</span>
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#101114]/80 text-white hover:border-[#C9A34A] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageIdx((prev) => (prev + 1) % images.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#101114]/80 text-white hover:border-[#C9A34A] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 border-b border-white/[0.08] bg-[#121317] px-6 py-3 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded border transition-colors cursor-pointer ${
                    idx === activeImageIdx ? 'border-[#C9A34A]' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <ResilientImage src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Project Details */}
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium text-[#C9A34A]">
              {project.category}
              {project.isDemonstration && ' · Demonstration Project'}
            </p>
            <h3 id="project-detail-title" className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
              {project.shortDescription}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-white/[0.08] bg-[#101114] p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#A6A6A6]">Project Scope</p>
                <p className="mt-1 text-sm text-[#F5F5F2]">{project.scope}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A6A6A6]">Software Used</p>
                <p className="mt-1 text-sm text-[#F5F5F2]">{project.softwareUsed.join(' · ')}</p>
              </div>
            </div>

            {project.deliverables.length > 0 && (
              <div className="mt-6">
                <h4 className="font-heading text-xs font-semibold tracking-wider text-white uppercase">
                  Technical Deliverables
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#F5F5F2]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A34A]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <span className="text-xs text-[#A6A6A6]">
                {project.isDemonstration
                  ? 'Sample demonstration entry illustrating BIM workflow capabilities.'
                  : 'Verified project archive entry.'}
              </span>
              <Link
                to={`/quote?projectType=${encodeURIComponent(project.category)}`}
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#C9A34A] px-5 py-2 font-heading text-xs font-semibold text-[#101114] hover:bg-[#d6b35f]"
              >
                Request Similar Project Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {fullscreenLightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen project image lightbox"
          onClick={() => setFullscreenLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreenLightbox(false)}
            aria-label="Close fullscreen image"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#181A1F] text-white hover:border-[#C9A34A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[88vh] max-w-6xl overflow-hidden rounded-lg border border-white/10" onClick={(e) => e.stopPropagation()}>
            <ResilientImage
              src={currentImg.url}
              alt={currentImg.alt}
              className="max-h-[85vh] w-auto object-contain"
            />
            <p className="bg-[#101114] px-4 py-2.5 text-center text-xs text-[#A6A6A6]">
              {currentImg.alt} ({activeImageIdx + 1} / {images.length})
            </p>
          </div>
        </div>
      )}
    </>
  );
};
