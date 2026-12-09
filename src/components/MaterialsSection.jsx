import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WOOL_MATERIALS } from '../data/products';
import { CursorGlowCard } from './CursorGlowCard';

export function MaterialsSection({ variant = 'full' }) {
  const prefersReduced = useReducedMotion();

  if (variant === 'compact') {
    return (
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-10 sm:mt-12 rounded-[24px] sm:rounded-[26px] bg-surface p-5 sm:p-8 card-shadow"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-forest">
              Yarns &amp; Materials
            </span>
            <h3 className="font-serif text-xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
              Available in 10 Signature Wools &amp; Fibers
            </h3>
          </div>
          <Link
            to="/products#materials"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-terracotta transition-colors shrink-0"
          >
            <span>Explore all materials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
          {WOOL_MATERIALS.map((item) => (
            <Link
              key={item.id}
              to={`/contact?material=${encodeURIComponent(item.name)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-bg hover:bg-forest hover:text-surface border border-ink/10 px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-ink transition-colors duration-200"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <div id="materials" className="mt-16 sm:mt-24 scroll-mt-28">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl space-y-2.5 mb-8 sm:mb-10"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-medium text-forest">
          Yarns &amp; Raw Materials
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink leading-[1.12]">
          Wools &amp; Fibers We Weave With
        </h2>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          Every weave in our catalog can be specified across ten carefully sourced wool, silk, and
          botanical fiber grades — matched to your durability, luster, and budget brief.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {WOOL_MATERIALS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: idx * 0.04, duration: 0.45 }}
          >
            <CursorGlowCard className="p-3.5 sm:p-5 h-full">
              <div className="flex flex-col justify-between h-full gap-3 sm:gap-4">
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                    <span className="inline-flex items-center justify-center rounded-full bg-cream text-forest font-display font-bold text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 shrink-0">
                      {item.index}
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.12em] font-medium text-ink-soft leading-tight">
                      {item.category}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base sm:text-lg font-medium text-ink leading-snug break-words">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/contact?material=${encodeURIComponent(item.name)}`}
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-forest hover:text-terracotta transition-colors pt-1"
                >
                  <span>Enquire with this yarn</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </CursorGlowCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
