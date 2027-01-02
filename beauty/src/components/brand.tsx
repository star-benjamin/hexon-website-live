import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { company } from './data/company';

const Brand = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="flex items-center gap-3 rounded">
    <span className="shrink-0 rounded-md bg-white p-[3px]">
      <img src={logo} alt="" width={575} height={487} className="h-14 w-auto lg:h-[74px]" />
    </span>
    <span className="max-w-40 leading-[1.15] font-semibold tracking-tight lg:text-lg lg:leading-[1.15]">{company.name}</span>
  </Link>
);

export default Brand;
