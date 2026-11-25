import TitleCard from "../components/title-card";
import Button from "../components/ui/button";
import logo from "../../public/favicon.png";
import sacim_lgbt from "../assets/04_sacim_logo_lgbt+.png";

import camisa from "../assets/camisa-exemplo-loja.png"
import caneca from "../assets/products/caneca-tirante-tusca.png"
import moletom from "../assets/products/moletons-canguru-usp.png"
import kit from "../assets/products/kit-bixo-2026.png"
import camisaImg from '../assets/camisa-exemplo-loja.png';
import { Link } from "react-router-dom";


type News = {
  id: number;
  date: string;
  title: string;
  summary: string;
};

type Product = {
  id: number;
  category: string;
  name: string;
  price: string;
  image: string;
  slug: string;
};

const news: News[] = [
  {
    id: 1,
    date: "15 nov. 2026",
    title: "Game Night reúne estudantes para uma noite de diversão",
    summary: "Confira como foi o evento organizado pela SACIM.",
  },
  {
    id: 2,
    date: "10 nov. 2026",
    title: "Eleições da SACIM estão chegando",
    summary: "Fique por dentro das próximas eleições.",
  },
  {
    id: 3,
    date: "02 nov. 2026",
    title: "Recepção dos Bixos 2026: feira de sobrevivência e encerramento divulgado",
    summary: "Confira as novidades sobre a recepção.",
  },
];

const products: Product[] = [
  {
    id: 1,
    category: "Vestuário",
    name: "Camiseta Bixo 2026",
    price: "R$ 59,90",
    image: camisa,
    slug: "camiseta-bixo",
  },
  {
    id: 2,
    category: "Acessórios",
    name: "Caneca SACIM no Tusca 750 ml",
    price: "R$ 39,90",
    image: caneca,
    slug: "caneca-tusca",
  },
  {
    id: 3,
    category: "Vestuário",
    name: "Moletom Canguru USP",
    price: "R$ 169,90",
    image: moletom,
    slug: "moletom-sacim",
  },
  {
    id: 4,
    category: "Coleção",
    name: "Kit Bixo 2026",
    price: "R$ 139,90",
    image: kit,
    slug: "kit-bixo-2026",
  },
];

function HistorySection() {
  return (
    <section className="flex flex-col items-center justify-start gap-10 border-b-2 border-l-2 border-sacim-blue-dark/20 p-5 shadow-md">

      <div className="w-full">
        <TitleCard>Nossa história</TitleCard>
      </div>

      <div className="grid w-full items-center align-middle gap-8 md:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="space-y-4 text-justify text-sm leading-relaxed text-sacim-gray-dark">
            <p>
              A Secretaria Acadêmica do Instituto de Ciências Matemáticas e de
              Computação tem como objetivo representar os estudantes, promover
              a integração acadêmica e contribuir para a construção de um
              ambiente universitário mais participativo.
            </p>

            <p>
              Ao longo de sua trajetória, a SACIM organiza atividades, eventos
              e iniciativas que aproximam os estudantes e fortalecem a
              comunidade acadêmica. Nosso compromisso é representar, acolher e
              construir experiências dentro da universidade.
            </p>
          </div>

          <div className="mt-5 flex justify-center">
            <Link to="/institutional">
              <Button className="!px-10 !py-2.5 text-sm">
                Veja mais
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex h-full w-full items-center justify-center">
          <img
            src={sacim_lgbt}
            alt="Imagem da SACIM"
            className="h-auto max-h-64 w-full max-w-xs object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  const featuredNews = {
    image: camisaImg,
    title: "Vendas do Kit TUSCA da SACIM começam amanhã!",
    summary:
      "As vendas do Kit TUSCA começam amanhã. Às 12h, através da nossa loja. Garanta seu produto dentro do prazo e fique atento, pois os produtos são limitados!",
    link: "/noticias/kit-tusca",
  };

  return (
    <section className="mt-14 flex flex-col items-center justify-start gap-6 px-2">

      <div className="w-full">
        <TitleCard>
          Últimas notícias
        </TitleCard>
      </div>

      <div className="grid gap-7 lg:grid-cols-[1.3fr_0.9fr]">
        {/* Notícia em destaque */}
        <article className="overflow-hidden rounded-lg border border-gray-200 shadow-md">
          <a href={featuredNews.link}>
            <img
              src={featuredNews.image}
              alt="Produtos da coleção TUSCA da SACIM"
              className="h-52 w-full object-cover"
            />
          </a>

          <div className="p-4">
            <h3 className="text-lg font-bold text-sacim-blue-dark">
              {featuredNews.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {featuredNews.summary}
            </p>

            <a href={featuredNews.link} className="mt-5 inline-block">
              <Button
                variant="secondary"
                className="!px-5 !py-2 text-xs"
              >
                Acesse a notícia completa
              </Button>
            </a>
          </div>
        </article>

        {/* Outras notícias */}
        <aside className="rounded-lg border border-sacim-orange/30 p-5">
          <div className="mb-4 flex items-center gap-3 border-b border-sacim-yellow pb-3">
            <img
              src={logo}
              alt=""
              className="h-6 w-6 object-contain"
            />
            <h3 className="text-sm font-bold uppercase text-sacim-blue-dark">
              Outras notícias
            </h3>
          </div>

          <div>
            {news.map((item) => (
              <article
                key={item.id}
                className="border-b border-blue-100 py-4 last:border-0"
              >
                <p className="text-[10px] text-gray-500">{item.date}</p>

                <h4 className="mt-1 text-sm font-bold text-sacim-blue-dark">
                  {item.title}
                </h4>

                <a
                  href={`/noticias/${item.id}`}
                  className="mt-2 inline-block text-xs font-semibold text-sacim-blue hover:underline"
                >
                  Ler mais +
                </a>
              </article>
            ))}
          </div>

          <div className="mt-3 text-right">
            <a
              href="/news"
              className="text-[10px] font-bold uppercase text-sacim-blue-dark hover:underline"
            >
              Mais notícias
            </a>
          </div>
        </aside>
      </div>

      {/* Botão amarelo, como na imagem */}
      <div className="mt-2 flex justify-center">
        <a href="/news">
          <Button className="!bg-sacim-yellow !px-10 text-sm !text-sacim-blue-dark hover:!bg-yellow-400">
            Acesse todas as notícias
          </Button>
        </a>
      </div>
    </section>
  );
}

function StoreSection() {
  return (
    <section className="mt-12 flex flex-col gap-8 justify-start">

      <div className="w-full">
        <TitleCard>Loja</TitleCard>
      </div>
     
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white p-2 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <a href={`/produto/${product.slug}`}>
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full rounded-md object-cover"
              />
            </a>

            <div className="px-1 pb-1 pt-3">
              <p className="text-[9px] font-bold uppercase tracking-wide text-gray-400">
                {product.category}
              </p>

              <h3 className="mt-1 truncate text-sm font-bold text-sacim-blue-dark">
                {product.name}
              </h3>

              <p className="mt-2 text-xs font-bold text-sacim-blue-dark">
                {product.price}
              </p>

              <a href={`/produto/${product.slug}`} className="mt-3 block">
                <Button
                  variant="secondary"
                  className="w-full !px-2 !py-2 text-xs"
                >
                  Ver produto
                </Button>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-2 flex justify-center">
        <a href="/store">
          <Button className="!px-10 text-sm">
            Conheça a loja da SACIM
          </Button>
        </a>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <header className="mb-12 text-center">
          <h1 className="font-display text-2xl font-bold leading-tight text-sacim-blue-dark sm:text-3xl">
            Secretaria Acadêmica do Instituto de Ciências
            <br className="hidden sm:block" /> Matemáticas e de Computação
          </h1>

          <div className="mx-auto mt-4 h-1 w-48 bg-sacim-yellow" />
        </header>

        <HistorySection />
        <NewsSection />
        <StoreSection />
      </div>
    </main>
  );
}

export default HomePage;