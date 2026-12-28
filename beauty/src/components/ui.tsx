import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories, company, type Category } from './data/company';

const buttonBase =
  'inline-flex min-h-11 items-center justify-center rounded px-5 text-[15px] font-semibold transition-colors';
const buttonStyles = {
  primary: `${buttonBase} bg-brand text-on-brand hover:bg-brand-hover`,
  secondary: `${buttonBase} border border-line-strong bg-card text-ink hover:bg-subtle`,
};

interface ButtonLinkProps {
  to: string;
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
}

export const ButtonLink = ({ to, variant = 'primary', children }: ButtonLinkProps) =>
  to.startsWith('http') ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={buttonStyles[variant]}>{children}</a>
  ) : (
    <Link to={to} className={buttonStyles[variant]}>{children}</Link>
  );

export const ArrowLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent hover:underline">
    {children}
    <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
  </Link>
);

export const SectionHeading = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="max-w-2xl">
    <h2 className="text-[28px] leading-tight font-semibold tracking-tight md:text-[34px]">{title}</h2>
    {children && <p className="mt-3 text-[17px] leading-relaxed text-muted">{children}</p>}
  </div>
);

export const PageHeader = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="bg-subtle">
    <div className="container-page py-12 md:pt-16 md:pb-14">
      <h1 className="text-4xl leading-tight font-semibold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>
    </div>
  </section>
);

interface FilterTabsProps {
  label: string;
  active: Category;
  onChange: (category: Category) => void;
}

export const FilterTabs = ({ label, active, onChange }: FilterTabsProps) => (
  <div role="group" aria-label={label} className="flex overflow-x-auto border-b border-line">
    {categories.map((category) => (
      <button
        key={category}
        type="button"
        aria-pressed={active === category}
        onClick={() => onChange(category)}
        className={`min-h-11 shrink-0 border-b-[3px] px-2.5 text-[15px] sm:px-4 transition-colors focus-visible:-outline-offset-2 ${
          active === category ? 'border-brand font-semibold' : 'border-transparent text-muted hover:border-line-strong hover:text-ink'
        }`}
      >
        {category}
      </button>
    ))}
  </div>
);

export const CtaBanner = () => (
  <section className="container-page pb-16 md:pb-22">
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-tint-line bg-tint p-6 md:p-10">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight md:text-[28px]">Tell us what you need built</h2>
        <p className="mt-2 text-muted">Our engineers typically respond within 24 hours.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/contactUs">Get a quote</ButtonLink>
        <ButtonLink to={company.whatsapp} variant="secondary">Chat on WhatsApp</ButtonLink>
      </div>
    </div>
  </section>
);
