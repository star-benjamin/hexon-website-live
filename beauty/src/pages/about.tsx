import { Award, Lightbulb, ShieldCheck, Users } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { CtaBanner, SectionHeading } from '../components/ui';

const strengths = [
  { icon: Award, title: 'Technical expertise', desc: 'ERA-compliant electrical installations and multi-modal biometric security.' },
  { icon: ShieldCheck, title: 'Security first', desc: 'Advanced IT networking integrated with industrial solar and power systems.' },
  { icon: Users, title: 'Social impact', desc: 'Ensuring long-term community project viability.' },
  { icon: Lightbulb, title: 'Future ready', desc: 'Aimed at a greener, safer Uganda.' },
];

const About = () => (
  <>
      <Helmet>
        <title>About Hexon Technical | Registered Engineering Firm in Uganda</title>
        <meta name="description" content="Established in 2021, Hexon Technical Services is a premier Ugandan engineering firm specializing in solar energy and integrated security IT systems for NGOs and the private sector." />
        <meta property="og:title" content="About Hexon Technical | Our Vision and Mission" />
        <meta property="og:description" content="Uganda's leading provider of renewable energy and integrated security solutions." />
        <meta name="keywords" content='Certified Electricians Uganda, Solar Energy Consultants Kampala, Hexon Technical Nansana, Engineering Tenders Uganda'/>
        <link rel="canonical" href="https://hexontechnicalservices.com/about" />
      </Helmet>

    <section className="bg-subtle">
      <div className="container-page grid items-center gap-8 py-10 md:py-16 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight md:text-5xl">Who we are</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Established in 2021, Hexon Technical Services Limited is a Ugandan engineering firm specialising in
            electrical, solar and advanced security IT systems.
          </p>
          <p className="mt-4 text-[15px] text-muted">Head office: Nansana-Nkowe, Hoima Road, Uganda</p>
        </div>
        <img
          src="/images/site/rig.jpg"
          alt="Hexon crew operating a borehole drilling rig"
          className="aspect-[16/10] w-full rounded-lg object-cover shadow-raised"
        />
      </div>
    </section>

    <section className="container-page grid gap-5 py-14 md:grid-cols-2 md:py-20">
      <div className="rounded-lg border border-line bg-card p-6 shadow-card md:p-9">
        <h2 className="text-2xl font-semibold tracking-tight">Our vision</h2>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          To be Uganda's leading provider of affordable, quality renewable energy and integrated security solutions.
        </p>
      </div>
      <div className="rounded-lg border border-line bg-card p-6 shadow-card md:p-9">
        <h2 className="text-2xl font-semibold tracking-tight">Our mission</h2>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          To provide affordable, reliable services in clean energy and digital security infrastructure across Uganda.
        </p>
      </div>
    </section>

    <section className="bg-subtle">
      <div className="container-page py-14 md:py-20">
        <SectionHeading title="The Hexon edge" />
        <ul className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map(({ icon: Icon, title, desc }) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.5} aria-hidden className="text-accent" />
              <h3 className="mt-4 text-[17px] font-semibold">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="container-page py-14 md:py-20">
      <SectionHeading title="Trusted by institutions">
        Hexon Technical is registered to provide high-grade services to government, NGOs and the private sector. We
        specialise in development aid and large-scale IT security management.
      </SectionHeading>
    </section>

    <CtaBanner />
  </>
);

export default About;
