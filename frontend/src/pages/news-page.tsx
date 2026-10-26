import Input from "../components/ui/input";

function NewsPage() {
  return (
    <main className="min-h-[55vh] px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <h1 className="m-0 text-4xl uppercase text-sacim-blue-dark sm:text-5xl">
            Notícias
          </h1>

          <form
            className="w-full sm:max-w-[320px]"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="relative block">
              <svg
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-sacim-blue-dark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <Input
                className="border-sacim-gray/30 bg-[#f4f4f7] pl-10"
                type="search"
                name="noticia"
                placeholder="Buscar notícias"
                aria-label="Buscar notícias"
              />
            </label>
          </form>
        </div>
      </div>
    </main>
  );
}

export default NewsPage;
