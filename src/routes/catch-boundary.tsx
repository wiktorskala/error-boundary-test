import { CatchBoundary, createFileRoute } from '@tanstack/react-router';
import { testLog } from '~/utils/test-log';

export const Route = createFileRoute('/catch-boundary')({
  component: CatchBoundaryComponent,
});

function CatchBoundaryComponent() {
  return (
    <>
      <div>ErrorBoundaryComponent</div>
      <CatchBoundary
        getResetKey={() => 'inner'}
        children={<InnerComponent />}
        errorComponent={ErrorComponent}
        onCatch={() => {
          testLog('CatchBoundary onCatch');
        }}
      />
    </>
  );
}

function InnerComponent() {
  throw new Error('ErrorBoundaryComponent error');
  return <div>InnerComponent</div>;
}

function ErrorComponent({ error }: { error: Error }) {
  testLog('Rendering ErrorComponent');
  return <div>ErrorComponent: {error.message}</div>;
}
