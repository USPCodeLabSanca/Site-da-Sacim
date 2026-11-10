import type { Noticia } from '../types/noticias';

interface NewsCardProps {
  noticia: Noticia;
}

function NewsCard({ noticia }: NewsCardProps) {
  return (
    <article className="flex flex-col md:flex-row bg-news-gray border border-gray-200/80 overflow-hidden transition-all shadow-[4px_0px_12px_rgba(0,0,0,0.05)] hover:shadow-[6px_0px_16px_rgba(0,0,0,0.08)] rounded-md">
      {/* 
        Imagem super compacta:
        - w-32 (128px) no mobile / md:w-28 (112px) no desktop.
        - Mantém proporção 3:4 (altura = ~149px no desktop).
      */}
      <div className="w-32 md:w-28 aspect-[3/4] flex-shrink-0 mx-auto md:mx-0">
        <img
          src={noticia.imagemUrl}
          alt={noticia.titulo}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-3 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 text-xs mb-1">
            <span className="text-sacim-blue-dark font-extrabold uppercase tracking-wide">
              {noticia.categoria}
            </span>
            <span className="text-sacim-yellow font-bold">•</span>
            <time className="text-sacim-gray-dark/70 font-medium">
              {noticia.data}
            </time>
          </div>

          <h2 className="font-display text-base font-normal text-sacim-blue-dark mb-1 leading-snug line-clamp-2">
            {noticia.titulo}
          </h2>

          <p className="text-sacim-gray-dark/80 text-xs leading-relaxed line-clamp-2">
            {noticia.resumo}
          </p>
        </div>

        <div>
          <a
            href={`/noticias/${noticia.slug || noticia.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sacim-blue-dark hover:underline mt-1.5 group"
          >
            Leia mais
            <svg
              className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default NewsCard;