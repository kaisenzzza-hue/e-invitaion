import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Calendar, BookOpen } from 'lucide-react';
import { StoryMilestone } from '../types';
import { gsap } from '../lib/smoothScroll';

interface OurStorySectionProps {
  story: StoryMilestone[];
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ story }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current && sectionRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 85%',
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="story" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-5xl mx-auto relative select-none overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5">
          <BookOpen className="w-3.5 h-3.5 text-gold-400" />
          <span>Love Story</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          ដំណើររឿងស្នេហា
        </h2>
        <p className="font-script text-2xl sm:text-3xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          How Our Forever Began
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          គ្រប់ពេលវេលាដែលយើងបានឆ្លងកាត់ជាមួយគ្នា គឺជាចំណងនិស្ស័យដែលមិនអាចកាត់ថ្លៃបាន
        </p>
      </div>

      {/* Story Timeline Container */}
      <div className="relative z-10">
        {/* Central Vertical Timeline Line (Desktop centered, Mobile left) with GSAP scrub */}
        <div
          ref={lineRef}
          style={{ transformOrigin: 'top center' }}
          className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-gold-400 via-gold-300 to-gold-500 -translate-x-1/2 pointer-events-none shadow-[0_0_12px_rgba(218,167,100,0.6)]"
        />

        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          {story.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-gold-400 flex items-center justify-center shadow-lg shadow-gold-500/30 z-20">
                  <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/30" />
                </div>

                {/* Content Card */}
                <div className="w-full pl-11 sm:pl-12 md:pl-0 md:w-1/2 md:px-8">
                  <div
                    className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-royal-950/80 border border-gold-500/25 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-gold-400/50 group ${
                      isEven ? 'md:text-left' : 'md:text-left'
                    }`}
                  >
                    {/* Header: Year & Date */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-moulpali text-base sm:text-lg text-gold-gradient px-3 py-1 rounded-xl bg-gold-500/15 border border-gold-400/30 shadow-inner">
                        {item.year}
                      </span>

                      {item.khmerDate && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-khmer">
                          <Calendar className="w-3.5 h-3.5 text-gold-400" />
                          <span>{item.khmerDate}</span>
                        </span>
                      )}
                    </div>

                    {/* Image if available */}
                    {item.imageUrl && (
                      <div className="my-3 rounded-2xl overflow-hidden border border-gold-500/20 aspect-[16/9] shadow-lg group-hover:border-gold-400/40 transition-colors">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Titles */}
                    <h3 className="font-moulpali text-base sm:text-lg text-gold-200 mt-2 mb-0.5 tracking-normal leading-relaxed">
                      {item.khmerTitle}
                    </h3>
                    <p className="font-serif text-xs text-slate-300 mb-2 italic">
                      {item.title}
                    </p>

                    {/* Descriptions */}
                    <p className="font-khmer text-xs sm:text-sm text-slate-300 leading-relaxed mb-1.5">
                      {item.khmerDescription}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Empty side for desktop alignment */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
