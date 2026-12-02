import { useState } from 'react';
import NewsCard from '../components/news-card';
import Input from '../components/ui/input';
import Pagination from '../components/ui/pagination';
import { NOTICIAS_MOCK } from '../types/noticias-mock';

const NEWS_PER_PAGE = 10;

function NewsPage() {
  const [busca, setBusca] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const termoBusca = busca.trim().toLowerCase();

  const noticiasFiltradas = NOTICIAS_MOCK.filter(
    (noticia) =>
      noticia.titulo.toLowerCase().includes(termoBusca) ||
      noticia.resumo.toLowerCase().includes(termoBusca) ||
      noticia.categoria.toLowerCase().includes(termoBusca)
  );

  const totalPages = Math.ceil(noticiasFiltradas.length / NEWS_PER_PAGE);

  const visibleNews = noticiasFiltradas.slice(
    (currentPage - 1) * NEWS_PER_PAGE,
    currentPage * NEWS_PER_PAGE
  );

  const handleBuscaChange = (value: string) => {
    setBusca(value);
    setCurrentPage(1);
  };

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
                value={busca}
                onChange={(e) => handleBuscaChange(e.target.value)}
              />
            </label>
          </form>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {visibleNews.length > 0 ? (
            visibleNews.map((noticia) => (
              <NewsCard key={noticia.id} noticia={noticia} />
            ))
          ) : (
            <p className="py-12 text-center text-sacim-gray-dark/70">
              Nenhuma notícia encontrada para a sua busca.
            </p>
          )}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </main>
  );
}

export default NewsPage;