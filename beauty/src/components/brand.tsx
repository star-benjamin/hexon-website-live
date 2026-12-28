import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { company } from './data/company';

const Brand = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="flex items-center gap-3 rounded">
    <span className="rounded bg-white p-0.5">
      <img src={logo} alt="" width={47} height={40} className="h-10 w-[47px] object-contain" />
    </span>
    <span className="font-semibold tracking-tight">{company.name}</span>
  </Link>
);

export default Brand;
