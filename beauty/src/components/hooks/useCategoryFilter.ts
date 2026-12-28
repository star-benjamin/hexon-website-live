import { useSearchParams } from 'react-router-dom';
import { categories, type Category } from '../data/company';

/** Keeps the selected category in the URL, so filtered views can be linked to. */
export const useCategoryFilter = () => {
  const [params, setParams] = useSearchParams();
  const active = categories.find((c) => c === params.get('category')) ?? 'All';

  const setActive = (category: Category) =>
    setParams(category === 'All' ? {} : { category }, { replace: true, state: { keepScroll: true } });

  return [active, setActive] as const;
};
