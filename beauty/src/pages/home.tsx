import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { serviceGroups } from '../components/data/servicesData';
import { ArrowLink, ButtonLink, CtaBanner, SectionHeading } from '../components/ui';

const stats = [
  { value: '50+', label: 'Projects done' },
  { value: '12', label: 'Expert engineers' },
  { value: '98%', label: 'Client retention' },
  { value: '24/7', label: 'Technical support' },
];

const Home = () => (
  <>
      <Helmet>
        <title>Hexon Technical Services | Solar, Electrical & Security in Uganda</title>
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://hexontechnicalservices.com/" />
        <meta property="og:title" content="Hexon Technical Services | Engineering, Solar & Security Experts in Uganda" />
        <meta property="og:description" content="Based in Nansana, Hexon Technical provides ERA-compliant electrical installations, industrial solar grids, and biometric security systems across Uganda. Reliability engineered for your business." />
        <meta property="og:url" content="https://hexontechnicalservices.com/" />
        <meta property="og:image" content="https://hexontechnicalservices.com/logo.jpg" />
        <meta name="keywords" content="Hexon Technical, Solar Uganda, Biometrics Kampala, Civil Engineering Wakiso, Electrical Auditing" />
      </Helmet>

    <section className="bg-subtle">
      <div className="container-page grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div className="order-last lg:order-first">
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.035em] md:text-5xl xl:text-[56px]">
            Precision engineering, built for Uganda
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Solar power, electrical, security and civil works from one team, serving Kampala, Wakiso and the wider region.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contactUs">Start your project</ButtonLink>
            <ButtonLink to="/services" variant="secondary">View services</ButtonLink>
          </div>
        </div>
        <img
          src="/images/site/engineer.jpg"
          alt="Hexon engineer in a hard hat and high-visibility vest wiring a control panel"
          width={650}
          height={367}
          fetchPriority="high"
          className="aspect-[16/10] w-full rounded-lg object-cover shadow-raised lg:aspect-[650/380]"
        />
      </div>
    </section>

    <section className="container-page py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="One contractor for the whole site">
          Power, security and structure, planned together and maintained by the same engineers.
        </SectionHeading>
        <ArrowLink to="/services">All services</ArrowLink>
      </div>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {serviceGroups.map((group) => (
          <Link
            key={group.category}
            to={`/services?category=${group.category}`}
            className="overflow-hidden rounded-lg border border-line bg-card shadow-card transition-shadow hover:shadow-raised"
          >
            <img src={group.cover} alt="" loading="lazy" className="h-44 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{group.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>

    <section className="bg-subtle">
      <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <img
          src="/images/site/borehole.jpg"
          alt="People pumping water at a completed community borehole"
          loading="lazy"
          className="aspect-[16/10] w-full rounded-lg object-cover"
        />
        <div>
          <p className="mb-3 text-sm font-semibold text-accent">Featured project</p>
          <SectionHeading title="Clean water, from drilling to first use">
            Borehole drilling, pump installation and commissioning of manual and solar-powered water supply across Uganda.
          </SectionHeading>
          <div className="mt-3">
            <ArrowLink to="/projects">See our projects</ArrowLink>
          </div>
        </div>
      </div>
    </section>

    <section className="container-page py-14 md:py-20">
      <SectionHeading title="Trusted by government, NGOs and business">
        Based in Nansana-Nkowe and working across Uganda since 2021.
      </SectionHeading>
      <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:gap-x-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end border-t-2 border-brand pt-4">
            <dt className="mt-1.5 text-[15px] text-muted">{stat.label}</dt>
            <dd className="text-[32px] leading-tight font-semibold tracking-tight md:text-[44px]">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <CtaBanner />
  </>
);

export default Home;
