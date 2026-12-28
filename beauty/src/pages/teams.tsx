import { Helmet } from 'react-helmet-async';
import { CtaBanner, PageHeader } from '../components/ui';

const teamMembers = [
  { name: 'Atamba Onnex', role: 'Managing Director', category: 'Leadership', image: '/images/employess/Onnex.jpeg' },
  { name: 'Nahabwe Edson', role: 'Director', category: 'Leadership', image: '/images/employess/edison.jpg' },
  { name: 'Twinomujuni Phiona', role: 'Procurement Officer', category: 'Administration', image: '/images/employess/Procurement officer Twinomujuni phiona.jpeg' },
  { name: 'Ssekitoleko James', role: 'Engineer', category: 'Engineering', image: '/images/employess/renewable.jpeg' },
  { name: 'Sukwe Benjamin', role: 'IT Officer', category: 'Technical', image: '/images/employess/sukwe.jpg' },
  { name: 'Kyampeire Olivia', role: 'Treasurer', category: 'Administration', image: '/images/employess/Kyampeire Olivia  Administrator.jpeg' },
  { name: 'Batwala Julius Lukwitira', role: 'Accountant Officer', category: 'Administration', image: '/images/employess/BATWALA JULIUS LUKWITIRA.jpeg' },
  { name: 'Kizza Edwin', role: 'Electrical Engineer', category: 'Engineering', image: '/images/employess/Electrical engineer kiiza Edwin.jpeg' },
  { name: 'Wafula Abraham', role: 'Electrical Engineer', category: 'Engineering', image: '/images/employess/wafula.jpeg' },
  { name: 'Acut Nabot', role: 'Civil Engineer', category: 'Engineering', image: '/images/employess/Acut Nabot civil Engineer.jpeg' },
  { name: 'Tumukwatse Benard', role: 'Surveyor', category: 'Engineering', image: '/images/employess/survey.jpeg' },
  { name: 'Ndide Roger Nalumoso', role: 'IT Technician', category: 'Technical', image: '/images/employess/IT Technician.jpeg' },
];

const Teams = () => (
  <>
      <Helmet>
        <title>Meet the Experts | Hexon Technical Team</title>
        <meta name="description" content="Meet the highly skilled professionals behind Uganda's most reliable electrical and solar installations." />
        <link rel="canonical" href="https://hexontechnicalservices.com/teams" />
        <meta name="keywords" content='Certified Engineers Uganda, Solar Technicians Kampala, IT Security Experts, Hexon Technical Staff'/>
      </Helmet>

    <PageHeader title="Our team">
      A multi-disciplinary workforce dedicated to precision engineering and sustainable infrastructure.
    </PageHeader>

    <ul className="container-page grid gap-6 py-10 sm:grid-cols-2 md:py-14 lg:grid-cols-4">
      {teamMembers.map((member) => (
        <li key={member.name} className="overflow-hidden rounded-lg border border-line bg-card shadow-card">
          <img src={member.image} alt={member.name} loading="lazy" className="h-72 w-full object-cover object-top" />
          <div className="p-5">
            <h2 className="text-lg leading-snug font-semibold">{member.name}</h2>
            <p className="mt-1 text-[15px] text-muted">{member.role}</p>
            <p className="mt-2 text-[13px] font-semibold text-accent">{member.category}</p>
          </div>
        </li>
      ))}
    </ul>

    <section className="container-page pb-14 md:pb-20">
      <h2 className="text-2xl font-semibold tracking-tight md:text-[28px]">A unified technical force</h2>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-muted">
        By integrating electrical, civil and IT expertise, we deliver turnkey solutions that are technically sound and
        future-proof.
      </p>
    </section>

    <CtaBanner />
  </>
);

export default Teams;
