import { Helmet } from 'react-helmet-async';
import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/contactForm';
import { company, telHref } from '../components/data/company';
import { ButtonLink, PageHeader } from '../components/ui';

const row = 'flex gap-4 border-b border-line py-5';
const icon = { size: 24, strokeWidth: 1.5, 'aria-hidden': true, className: 'shrink-0 text-accent' } as const;

const ContactUs = () => (
  <>
      <Helmet>
        <title>Contact Hexon Technical | Get a Professional Quote</title>
        <meta name="description" content="Get a technical quote for solar, security, and electrical services in Wakiso & Kampala." />
        <link rel="canonical" href="https://hexontechnicalservices.com/contactUs" />
        <meta name="keywords" content='Request Quote Solar, Electrical Repair Kampala, Security Audit Wakiso, Hexon Technical Phone Number, Nansana Office Location'/>
      </Helmet>

    <PageHeader title="Talk to an engineer">
      Tell us about your project. We typically respond within 24 hours.
    </PageHeader>

    <div className="container-page grid items-start gap-12 py-10 md:py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <ContactForm />
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Reach us directly</h2>
        <div className={row}>
          <Phone {...icon} />
          <div>
            <h3 className="text-[15px] font-semibold">Call us</h3>
            {company.phones.map((phone) => (
              <a key={phone} href={telHref(phone)} className="block py-1 text-[15px] text-muted hover:text-ink hover:underline">{phone}</a>
            ))}
          </div>
        </div>
        <div className={row}>
          <Mail {...icon} />
          <div>
            <h3 className="text-[15px] font-semibold">Email</h3>
            <a href={`mailto:${company.email}`} className="block py-1 text-[15px] break-all text-muted hover:text-ink hover:underline">{company.email}</a>
          </div>
        </div>
        <div className={row}>
          <MapPin {...icon} />
          <div>
            <h3 className="text-[15px] font-semibold">Office</h3>
            <p className="py-1 text-[15px] text-muted">Nansana, Nkowe Mende, Uganda</p>
          </div>
        </div>
        <div className="mt-6">
          <ButtonLink to={company.whatsapp} variant="secondary">Chat on WhatsApp</ButtonLink>
        </div>
        <p className="mt-4 text-sm text-muted">Technical support is available 24/7.</p>
      </div>
    </div>
  </>
);

export default ContactUs;
