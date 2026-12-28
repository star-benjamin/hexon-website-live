import { ButtonLink } from '../components/ui';

const NotFound = () => (
  <section className="container-page flex min-h-[65vh] flex-col items-start justify-center py-16">
    <p className="text-sm font-semibold text-accent">Error 404</p>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">We can’t find that page</h1>
    <p className="mt-4 mb-7 max-w-lg text-lg leading-relaxed text-muted">
      It may have moved, or the address may be mistyped.
    </p>
    <div className="flex flex-wrap gap-3">
      <ButtonLink to="/">Go to home</ButtonLink>
      <ButtonLink to="/contactUs" variant="secondary">Contact us</ButtonLink>
    </div>
  </section>
);

export default NotFound;
