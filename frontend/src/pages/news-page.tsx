import { useState } from 'react';
import NewsCard from '../components/news-card';
import Input from '../components/ui/input';
import Button from '../components/ui/button';
import type { Noticia } from '../types/noticias';
import camisaImg from '../assets/camisa-exemplo-loja.png';

// Dados MOCK de exemplo
const NOTICIAS_MOCK: Noticia[] = [
  {
    id: '1',
    categoria: 'Vendas',
    data: '26 de setembro de 2026',
    titulo: 'Vendas do Kit TUSCA da SACIM começam amanhã',
    resumo:
      'As vendas do Kit TUSCA da SACIM começam amanhã, às 12h. Garanta seus produtos dentro do prazo e fique atento, pois os itens são limitados!',
    imagemUrl: camisaImg,
  },
  {
    id: '2',
    categoria: 'Eventos',
    data: '26 de setembro de 2026',
    titulo: 'Game Night reúne estudantes para uma noite de diversão',
    resumo:
      'Uma noite especial para reunir os amigos, se divertir e aproveitar diferentes jogos está chegando! A Game Night promete muita interação e descontração para toda a comunidade acadêmica.',
    imagemUrl: '', // Imagem não existente para testar fallback
  },
  {
    id: '3',
    categoria: 'Comunidade',
    data: '26 de setembro de 2026',
    titulo: 'Eleições da SACIM estão chegando',
    resumo:
      'A comunidade acadêmica se prepara para escolher a nova gestão da SACIM. Confira as informações e participe!',
    imagemUrl: camisaImg,
  },
];

function NewsPage() {
  const [busca, setBusca] = useState('');


  const noticiasFiltradas = NOTICIAS_MOCK.filter(
    (noticia) =>
      noticia.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      noticia.resumo.toLowerCase().includes(busca.toLowerCase())
  );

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
                onChange={(e) => setBusca(e.target.value)}
              />
            </label>
          </form>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {noticiasFiltradas.length > 0 ? (
            noticiasFiltradas.map((noticia) => (
              <NewsCard key={noticia.id} noticia={noticia} />
            ))
          ) : (
            <p className="py-12 text-center text-sacim-gray-dark/70">
              Nenhuma notícia encontrada para a sua busca.
            </p>
          )}
        </div>

        {/* Paginação */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <Button
            variant="primary"
            className="!rounded-md !bg-[#e5e5e0] !px-3.5 !py-1.5 !text-sm !text-sacim-gray-dark hover:!bg-[#d8d8d3]"
          >
            «
          </Button>
          <Button
            variant="primary"
            className="!rounded-md !bg-sacim-yellow !px-3.5 !py-1.5 !text-sm !text-sacim-blue-dark"
          >
            1
          </Button>
          <Button
            variant="primary"
            className="!rounded-md !bg-[#e5e5e0] !px-3.5 !py-1.5 !text-sm !text-sacim-gray-dark hover:!bg-[#d8d8d3]"
          >
            2
          </Button>
          <Button
            variant="primary"
            className="!rounded-md !bg-[#e5e5e0] !px-3.5 !py-1.5 !text-sm !text-sacim-gray-dark hover:!bg-[#d8d8d3]"
          >
            »
          </Button>
        </div>
      </div>
    </main>
  );
}

export default NewsPage;



/*import Input from "../components/ui/input";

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

export default NewsPage;*/
