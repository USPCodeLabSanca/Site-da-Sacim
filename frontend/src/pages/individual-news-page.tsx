import { useParams, Link } from 'react-router-dom';
import type { Noticia } from '../types/noticias';
import camisaImg from '../assets/camisa-exemplo-loja.png';

// Dados MOCK diretamente na página
const NOTICIAS_MOCK: Noticia[] = [
  {
    id: '1',
    slug: 'vendas-kit-tusca-sacim',
    categoria: 'Vendas',
    data: '26 de setembro de 2026',
    titulo: 'Vendas do Kit TUSCA da SACIM começam amanhã',
    resumo:
      'As vendas do Kit TUSCA da SACIM começam amanhã, às 12h. Garanta seus produtos dentro do prazo e fique atento, pois os itens são limitados!',
    imagemUrl: camisaImg,
    bloco: [
      {
        id: 1,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Para quem já demonstrou interesse',
        texto:
          'Os estudantes que preencheram anteriormente o formulário de interesse não precisam realizar um novo cadastro de interesse. Basta acessar o formulário de compra durante o período de vendas e selecionar os produtos nos tamanhos informados anteriormente.',
        imagens: [],
      },
      {
        id: 2,
        ordem: 2,
        tipoLayout: 'IMAGEM_TEXTO',
        subTitle: 'O que vem no kit',
        texto:
          'O kit deste ano foi pensado para representar o ICMC com muito estilo e conforto durante todos os dias de jogos e festas. Ele acompanha camiseta exclusiva em algodão, caneca personalizada e tirante.',
        imagens: [
          {
            id: 10,
            url: camisaImg,
            legenda: 'Modelo oficial da camiseta 2026',
            ordem: 1,
          },
        ],
      },
      {
        id: 3,
        ordem: 3,
        tipoLayout: 'TEXTO_IMAGEM',
        subTitle: 'E quem não preencheu o formulário de interesse?',
        texto:
          'Quem não participou da etapa anterior também poderá realizar a compra. Nesse caso, os pedidos serão atendidos por ordem de chegada, conforme a disponibilidade dos produtos.',
        imagens: [
          {
            id: 11,
            url: camisaImg,
            legenda: 'Detalhes da estampa',
            ordem: 1,
          },
        ],
      },
      {
        id: 4,
        ordem: 4,
        tipoLayout: 'DUAS_IMAGENS',
        subTitle: 'Anote na agenda',
        texto: null,
        imagens: [
          { id: 12, url: camisaImg, legenda: 'Visão frontal', ordem: 1 },
          { id: 13, url: camisaImg, legenda: 'Visão traseira', ordem: 2 },
        ],
      },
    ],
  },
  {
    id: '2',
    slug: 'game-night-estudantes',
    categoria: 'Eventos',
    data: '26 de setembro de 2026',
    titulo: 'Game Night reúne estudantes para uma noite de diversão',
    resumo:
      'Uma noite especial para reunir os amigos, se divertir e aproveitar diferentes jogos está chegando! A Game Night promete muita interação e descontração para toda a comunidade acadêmica.',
    imagemUrl: camisaImg,
    bloco: [
      {
        id: 5,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Como vai funcionar',
        texto:
          'Prepare seu grupo de amigos! A Game Night da SACIM contará com jogos de tabuleiro, card games e campeonatos amistosos abertos para todos os alunos do instituto.',
        imagens: [],
      },
      {
        id: 6,
        ordem: 2,
        tipoLayout: 'TEXTO_IMAGEM',
        subTitle: null,
        texto:
          'Teremos mesas dedicadas para partidas rápidas e torneios casuais. Não precisa levar equipamento: os jogos serão disponibilizados no local.',
        imagens: [
          {
            id: 20,
            url: camisaImg,
            legenda: 'Espaço de integração da Game Night',
            ordem: 1,
          },
        ],
      },
    ],
  },
  {
    id: '3',
    slug: 'eleicoes-sacim-chegando',
    categoria: 'Comunidade',
    data: '26 de setembro de 2026',
    titulo: 'Eleições da SACIM estão chegando',
    resumo:
      'A comunidade acadêmica se prepara para escolher a nova gestão da SACIM. Confira as informações e participe!',
    imagemUrl: camisaImg,
    bloco: [
      {
        id: 7,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Cronograma e participação',
        texto:
          'O processo eleitoral para a próxima gestão da Secretaria Acadêmica já tem data marcada. Confira o edital completo e as propostas das chapas inscritas.',
        imagens: [],
      },
      {
        id: 8,
        ordem: 2,
        tipoLayout: 'IMAGEM_TEXTO',
        subTitle: null,
        texto:
          'Participar das eleições é fundamental para fortalecer a representação discente e os projetos acadêmicos, culturais e sociais do nosso curso.',
        imagens: [
          {
            id: 21,
            url: camisaImg,
            legenda: 'Comunidade acadêmica da SACIM',
            ordem: 1,
          },
        ],
      },
    ],
  },
];

function NewsDetailPage() {
  const { slugOrId } = useParams();

  const noticia = NOTICIAS_MOCK.find(
    (item) =>
      String(item.id) === slugOrId ||
      (item.slug && item.slug === slugOrId)
  );

  if (!noticia) {
    return (
      <main className="mx-auto max-w-[1240px] px-4 py-14 text-center">
        <h1 className="text-2xl text-sacim-blue-dark">Notícia não encontrada</h1>
        <p className="mt-2 text-sm text-sacim-gray-dark/70">
          Parâmetro recebido na URL: <code>{slugOrId ?? 'nenhum'}</code>
        </p>
        <Link
          to="/news"
          className="mt-4 inline-block text-sm font-bold text-sacim-blue-dark underline"
        >
          Voltar para notícias
        </Link>
      </main>
    );
  }

  const blocosOrdenados = [...(noticia.bloco || [])].sort(
    (a, b) => a.ordem - b.ordem
  );

  const outrasNoticias = NOTICIAS_MOCK.filter(
    (item) => item.id !== noticia.id
  ).slice(0, 2);

  return (
    <main className="min-h-[55vh] px-4 py-10 sm:px-8 sm:py-14">
      <article className="mx-auto max-w-[900px]">
        {/* Categoria e Data */}
        <div className="flex items-center gap-2 text-xs">
          <span className="font-extrabold uppercase text-sacim-blue-dark">
            {noticia.categoria}
          </span>
          <span className="font-bold text-sacim-yellow">•</span>
          <time className="text-sacim-gray-dark/70">{noticia.data}</time>
        </div>

        {/* Título */}
        <h1 className="mt-2 text-3xl leading-tight text-sacim-blue-dark sm:text-4xl">
          {noticia.titulo}
        </h1>

        {/* Resumo */}
        {noticia.resumo && (
          <p className="mt-4 text-base font-medium leading-relaxed text-sacim-gray-dark/90">
            {noticia.resumo}
          </p>
        )}

        {/* Imagem de Capa */}
        {noticia.imagemUrl && (
          <img
            src={noticia.imagemUrl}
            alt={noticia.titulo}
            className="my-8 max-h-[420px] w-full rounded-md object-cover"
          />
        )}

        {/* Blocos da notícia */}
        <div className="mt-8 space-y-8">
          {blocosOrdenados.map((bloco) => {
            const imagensOrdenadas = [...(bloco.imagens || [])].sort(
              (a, b) => a.ordem - b.ordem
            );
            const primeiraImagem = imagensOrdenadas[0];
            const imagemNaEsquerda = bloco.tipoLayout === 'IMAGEM_TEXTO';

            return (
              <div key={bloco.id}>
                {/* Subtítulo do bloco com barra lateral amarela */}
                {bloco.subTitle && (
                  <h2 className="mb-3 border-l-4 border-sacim-yellow pl-3 text-xl font-extrabold text-sacim-blue-dark sm:text-2xl">
                    {bloco.subTitle}
                  </h2>
                )}

                {bloco.tipoLayout === 'TEXTO' && (
                  <p className="whitespace-pre-line text-justify leading-relaxed text-black">
                    {bloco.texto}
                  </p>
                )}

                {bloco.tipoLayout === 'DUAS_IMAGENS' && (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {imagensOrdenadas.slice(0, 2).map((img) => (
                      <figure key={img.id} className="overflow-hidden">
                        <img
                          src={img.url}
                          alt={img.legenda || 'Imagem da notícia'}
                          className="h-64 w-full rounded-md object-cover"
                        />
                        {img.legenda && (
                          <figcaption className="mt-2 text-center text-xs text-sacim-gray-dark/70">
                            {img.legenda}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}

                {(bloco.tipoLayout === 'TEXTO_IMAGEM' ||
                  bloco.tipoLayout === 'IMAGEM_TEXTO') && (
                  <div
                    className={`flex flex-col gap-8 md:items-center ${
                      imagemNaEsquerda ? 'md:flex-row-reverse' : 'md:flex-row'
                    }`}
                  >
                    <p className="flex-1 whitespace-pre-line text-justify leading-relaxed text-black">
                      {bloco.texto}
                    </p>

                    {primeiraImagem && (
                      <figure className="w-full shrink-0 md:w-[45%]">
                        <img
                          src={primeiraImagem.url}
                          alt={primeiraImagem.legenda || 'Imagem da notícia'}
                          className="h-64 w-full rounded-md object-cover"
                        />
                        {primeiraImagem.legenda && (
                          <figcaption className="mt-2 text-center text-xs text-sacim-gray-dark/70">
                            {primeiraImagem.legenda}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Seção "Continue lendo" */}
        {outrasNoticias.length > 0 && (
          <section className="mt-14 border-t border-gray-200 pt-10">
            <h2 className="mb-6 text-2xl font-extrabold text-sacim-blue-dark sm:text-3xl">
              Continue lendo
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {outrasNoticias.map((item) => (
                <Link
                  key={item.id}
                  to={`/noticias/${item.id}`}
                  className="group flex overflow-hidden bg-[#F5F5F5] transition hover:bg-[#ECECEC]"
                >
                  <div className="h-28 w-36 shrink-0 bg-neutral-300 sm:w-44">
                    {item.imagemUrl && (
                      <img
                        src={item.imagemUrl}
                        alt={item.titulo}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex flex-col justify-center px-4 py-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      {item.categoria}
                    </span>
                    <h3 className="mt-1 text-base font-extrabold leading-snug text-sacim-blue-dark group-hover:underline sm:text-lg">
                      {item.titulo}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Voltar para notícias */}
        <div className="mt-12 text-center">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sacim-blue-dark hover:underline"
          >
            ← Voltar para notícias
          </Link>
        </div>
      </article>
    </main>
  );
}

export default NewsDetailPage;