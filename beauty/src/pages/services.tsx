import { Helmet } from 'react-helmet-async';
import { serviceGroups } from '../components/data/servicesData';
import { useCategoryFilter } from '../components/hooks/useCategoryFilter';
import { CtaBanner, FilterTabs, PageHeader } from '../components/ui';

const Services = () => {
  const [active, setActive] = useCategoryFilter();
  const groups = active === 'All' ? serviceGroups : serviceGroups.filter((g) => g.category === active);

  return (
    <>
      <Helmet>
        <title>Engineering & Security Services | Solar, Electrical & Biometrics Uganda</title>
        <meta name="description" content="Expert electrical auditing, industrial solar installation, biometric security, and civil works across Kampala and Uganda." />
        <meta property="og:title" content="Engineering & Security Services | Hexon Technical" />
        <meta property="og:description" content="Comprehensive solar, electrical, and security services tailored for the Ugandan market." />
        <link rel="canonical" href="https://hexontechnicalservices.com/services" />
      </Helmet>

      <PageHeader title="Services">
        Engineering that connects power, security and structure, from a single installation to a full facility.
      </PageHeader>

      <div className="container-page pt-6 pb-14 md:pb-20">
        <FilterTabs label="Filter services" active={active} onChange={setActive} />
        {groups.map((group) => (
          <section key={group.category} className="border-b border-line py-10 md:py-12">
            <h2 className="text-2xl font-semibold tracking-tight md:text-[28px]">{group.title}</h2>
            <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-12">
              <img src={group.image} alt={group.imageAlt} loading="lazy" className="h-56 w-full rounded-lg object-cover" />
              <ul className="grid content-start gap-8 sm:grid-cols-2">
                {group.services.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex gap-4">
                    <Icon size={28} strokeWidth={1.5} aria-hidden className="shrink-0 text-accent" />
                    <div>
                      <h3 className="text-[17px] font-semibold">{title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <CtaBanner />
    </>
  );
};

export default Services;
