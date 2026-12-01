import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, subtitle, actionText, actionHref, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <div
      className={`mb-8 sm:mb-11 flex flex-col gap-3 ${
        isCenter ? 'items-center text-center max-w-2xl mx-auto' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div>
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B68938] mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2B2420] leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-[#6E635D] mt-2 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && actionHref && (
        <Link
          to={actionHref}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#832729] hover:text-[#631B1D] group shrink-0 mt-1"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
