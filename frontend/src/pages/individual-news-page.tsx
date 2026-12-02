import { useParams, Link } from 'react-router-dom';
import { NOTICIAS_MOCK } from '../types/noticias-mock';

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
            className="my-6 max-h-[240px] w-full rounded-md object-cover sm:max-h-[280px]"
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
                  <h2 className="mb-8 border-l-4 border-sacim-yellow pl-3 text-xl font-extrabold text-sacim-blue-dark sm:mb-6 sm:text-2xl">
                    {bloco.subTitle}
                  </h2>
                )}

                {bloco.tipoLayout === 'TEXTO' && (
                  <p className="whitespace-pre-line text-justify leading-relaxed text-black">
                    {bloco.texto}
                  </p>
                )}

                {bloco.tipoLayout === 'DUAS_IMAGENS' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {imagensOrdenadas.slice(0, 2).map((img) => (
                      <figure key={img.id} className="overflow-hidden">
                        <img
                          src={img.url}
                          alt={img.legenda || 'Imagem da notícia'}
                          className="h-40 w-full rounded-md object-cover sm:h-48"
                        />
                        {img.legenda && (
                          <figcaption className="mt-1.5 text-center text-xs text-sacim-gray-dark/70">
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
                    className={`flex flex-col gap-5 md:items-center ${
                      imagemNaEsquerda ? 'md:flex-row-reverse' : 'md:flex-row'
                    }`}
                  >
                    <p className="flex-1 whitespace-pre-line text-justify leading-relaxed text-black">
                      {bloco.texto}
                    </p>

                    {primeiraImagem && (
                      <figure className="w-full shrink-0 md:w-[30%]">
                        <img
                          src={primeiraImagem.url}
                          alt={primeiraImagem.legenda || 'Imagem da notícia'}
                          className="h-40 w-full rounded-md object-cover sm:h-44"
                        />
                        {primeiraImagem.legenda && (
                          <figcaption className="mt-1.5 text-center text-xs text-sacim-gray-dark/70">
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
                  <div className="h-24 w-32 shrink-0 bg-neutral-300 sm:w-36">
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