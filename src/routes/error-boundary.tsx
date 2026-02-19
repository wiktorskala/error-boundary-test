import { createFileRoute } from '@tanstack/react-router';
import { ErrorBoundary } from './-ErrorBoundary';

export const Route = createFileRoute('/error-boundary')({
  component: ErrorBoundaryComponent,
});

function ErrorBoundaryComponent() {
  return (
    <>
      <div>CatchBoundaryComponent</div>
      <ErrorBoundary>
        <InnerComponent />
      </ErrorBoundary>
    </>
  );
}

function InnerComponent() {
  throw new Error('ErrorBoundaryComponent error');
  return <div>InnerComponent</div>;
}
