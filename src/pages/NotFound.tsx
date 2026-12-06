import { Button } from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found.',
    path: '/404',
  });

  return (
    <section className="section-y bg-ivory">
      <div className="container-editorial max-w-3xl">
        <p className="eyebrow flex items-center gap-4 text-stone">
          <span aria-hidden="true" className="h-px w-10 bg-bronze" />
          Error 404
        </p>
        <h1 className="display-lg mt-7 text-ink">This Room Hasn’t Been Designed Yet.</h1>
        <p className="body-lg mt-6 max-w-measure text-stone">
          The page you were looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/" variant="dark" arrow>
            Return Home
          </Button>
          <Button to="/projects" variant="outline">
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
