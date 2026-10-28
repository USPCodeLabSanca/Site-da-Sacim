type InConstructionProps = {
  title: string;
};

function InConstruction({ title }: InConstructionProps) {
  return (
    <main className="flex min-h-[55vh] items-center px-4 py-16 sm:px-8">
      <section
        className="mx-auto w-full max-w-4xl border-l-4 border-sacim-yellow bg-white px-6 py-10 shadow-[0_8px_28px_rgb(25_20_100_/_8%)] sm:px-12 sm:py-14"
        aria-labelledby="construction-title"
      >
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-sacim-blue">
          SACIM · Em breve
        </p>
        <h1
          id="construction-title"
          className="mb-4 text-4xl text-sacim-blue-dark sm:text-5xl"
        >
          {title}
        </h1>
        <p className="mb-6 font-display text-2xl text-sacim-blue-dark sm:text-3xl">
          Em Construção
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-sacim-gray-dark">
          Estamos preparando esta página para você. Em breve, novidades por aqui!
        </p>
      </section>
    </main>
  );
}

export default InConstruction;
