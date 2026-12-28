import { Link } from 'react-router-dom';
import Brand from './brand';
import { company, telHref } from './data/company';
import { serviceGroups } from './data/servicesData';

const companyLinks = [
  { name: 'About', path: '/about' },
  { name: 'Team', path: '/teams' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contactUs' },
];

const linkStyle = 'inline-block py-1.5 hover:text-ink hover:underline';

const Footer = () => (
  <footer className="border-t border-line bg-subtle text-sm text-muted">
    <div className="container-page pt-12 pb-8">
      <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-[2fr_1.2fr_1fr_1.6fr]">
        <div className="text-ink">
          <Brand />
          <p className="mt-3 text-muted">We are more than conquerors</p>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-ink">Services</h2>
          <ul>
            {serviceGroups.map((group) => (
              <li key={group.category}>
                <Link to={`/services?category=${group.category}`} className={linkStyle}>{group.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-ink">Company</h2>
          <ul>
            {companyLinks.map((link) => (
              <li key={link.path}><Link to={link.path} className={linkStyle}>{link.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-ink">Contact</h2>
          <ul>
            <li className="py-1.5">Nansana, Wakiso-Nkowe Mende Rd, Uganda</li>
            {company.phones.map((phone) => (
              <li key={phone}><a href={telHref(phone)} className={linkStyle}>{phone}</a></li>
            ))}
            <li><a href={`mailto:${company.email}`} className={`${linkStyle} break-all`}>{company.email}</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-10 border-t border-line pt-5 text-[13px]">
        © {new Date().getFullYear()} Hexon Technical Services Ltd.
      </p>
    </div>
  </footer>
);

export default Footer;
