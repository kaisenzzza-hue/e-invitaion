import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Heart } from 'lucide-react';
import { GalleryItem } from '../types';
import { gsap } from '../lib/smoothScroll';

interface PhotoGallerySectionProps {
  gallery: GalleryItem[];
}

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({ gallery }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-card', {
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! > 0 ? prev! - 1 : gallery.length - 1));
  }, [selectedIndex, gallery.length]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! < gallery.length - 1 ? prev! + 1 : 0));
  }, [selectedIndex, gallery.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  return (
    <section ref={sectionRef} id="gallery" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto relative select-none overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,550px)] h-[min(90vw,550px)] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-12 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5">
          <Camera className="w-3.5 h-3.5 text-gold-400" />
          <span>Our Memories</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          រូបថតអនុស្សាវរីយ៍
        </h2>
        <p className="font-script text-2xl sm:text-3xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Sweet Pre-Wedding Moments
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          អនុស្សាវរីយ៍ផ្អែមល្ហែម នៃដំណើរស្នេហាឆ្ពោះទៅកាន់ថ្ងៃពិសេសនៃជីវិត
        </p>
      </div>

      {/* Responsive Photo Grid (Masonry / Mosaic Look) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 relative z-10">
        {gallery.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(index)}
            className="gallery-card group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-gold-500/25 bg-slate-900 shadow-xl cursor-pointer aspect-[3/4] sm:aspect-[4/5] transform transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-gold-500/20"
          >
            {/* Image */}
            <img
              src={item.url}
              alt={item.title || `Wedding Photo ${index + 1}`}
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05] group-hover:brightness-100 group-hover:scale-108 transition-all duration-700 ease-out"
              loading="lazy"
            />

            {/* Gradient Overlay & Hover Information */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
              <div className="flex justify-end">
                <span className="p-2 rounded-full bg-black/60 border border-gold-400/40 text-gold-300 shadow-md backdrop-blur-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                {item.khmerTitle && (
                  <p className="font-moulpali text-xs sm:text-sm text-gold-200 tracking-normal leading-relaxed">
                    {item.khmerTitle}
                  </p>
                )}
                {item.title && (
                  <p className="text-[11px] font-serif text-slate-300 line-clamp-1 mt-0.5">
                    {item.title}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-2 sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Bar with Counter & Close Button */}
            <div
              className="absolute top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between z-30 pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-gold-500/30 text-gold-300 text-xs font-mono shadow-lg backdrop-blur-md">
                {selectedIndex + 1} / {gallery.length}
              </div>

              <button
                onClick={closeLightbox}
                className="w-10 h-10 rounded-full bg-slate-900/80 border border-gold-500/30 text-gold-300 hover:text-white hover:border-gold-300 flex items-center justify-center shadow-lg backdrop-blur-md transition-all"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-2 sm:left-6 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-900/80 border border-gold-500/30 text-gold-300 hover:text-white hover:border-gold-300 flex items-center justify-center shadow-xl backdrop-blur-md transition-all"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-2 sm:right-6 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-900/80 border border-gold-500/30 text-gold-300 hover:text-white hover:border-gold-300 flex items-center justify-center shadow-xl backdrop-blur-md transition-all"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Center Active Image */}
            <div
              className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                src={gallery[selectedIndex].url}
                alt={gallery[selectedIndex].title || 'Wedding Photo'}
                className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-gold-500/30"
              />

              {/* Caption */}
              {(gallery[selectedIndex].khmerTitle || gallery[selectedIndex].caption) && (
                <div className="mt-3 text-center px-4">
                  {gallery[selectedIndex].khmerTitle && (
                    <p className="font-moulpali text-sm sm:text-base text-gold-200 tracking-normal leading-relaxed">
                      {gallery[selectedIndex].khmerTitle}
                    </p>
                  )}
                  {gallery[selectedIndex].caption && (
                    <p className="text-xs text-slate-300 font-sans mt-0.5 max-w-md mx-auto">
                      {gallery[selectedIndex].caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
