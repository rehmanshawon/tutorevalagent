import { APP_NAME } from '@tutoreval/shared';

const capabilities = [
  'Generate educational content',
  'Score outputs against rubrics',
  'Diagnose weak answers',
  'Promote better prompt versions'
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cloud px-6 py-10 text-ink">
      <section className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex items-center justify-between border-b border-ink/10 pb-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-meadow">
            Portfolio platform
          </p>
          <span className="rounded border border-amberline/40 px-3 py-1 text-sm text-ink/70">
            Sprint 0
          </span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            {APP_NAME}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            A self-improving evaluation workspace for AI-generated learning content,
            built to compare prompt versions with measurable quality gates.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {capabilities.map((capability) => (
            <div
              className="border border-ink/10 bg-white p-4 text-sm font-medium shadow-sm"
              key={capability}
            >
              {capability}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
