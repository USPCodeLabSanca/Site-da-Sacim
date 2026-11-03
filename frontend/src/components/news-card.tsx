import type { Noticia } from '../types/noticias';

interface NewsCardProps{
  noticia: Noticia;
}

function NewsCard({ noticia }: NewsCardProps) {
  return (
    <article className="flex flex-col md:flex-row bg-sacim-gray border border-gray-200/80 overflow-hidden transition-all shadow-[4px_0px_12px_rgba(0,0,0,0.1)] hover:shadow-[6px_0px_16px_rgba(0,0,0,0.08)]">
      <div className="w-full md:w-80 h-48 md:h-auto flex-shrink-0">
        <img
          src={noticia.imagemUrl}
          alt={noticia.titulo}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 text-xs mb-2">
            <span className="text-sacim-blue-dark font-extrabold uppercase tracking-wide">
              {noticia.categoria}
            </span>
            <span className="text-sacim-yellow font-bold">•</span>
            <time className="text-sacim-gray-dark/70 font-medium">
              {noticia.data}
            </time>
          </div>

          <h2 className="font-display text-2xl font-normal text-sacim-blue-dark mb-2 leading-snug line-clamp-2">
            {noticia.titulo}
          </h2>

          <p className="text-sacim-gray-dark/80 text-sm leading-relaxed line-clamp-3">
            {noticia.resumo}
          </p>
        </div>

        <div>
          <a
            href={`/noticias/${noticia.slug || noticia.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sacim-blue-dark hover:underline mt-4 group"
          >
            Leia mais
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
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
