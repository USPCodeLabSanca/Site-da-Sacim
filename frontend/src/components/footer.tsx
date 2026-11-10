import sacimLogo from "../assets/sacim-logo2.png";

function Footer() {
  return (
    <footer className="bg-sacim-blue-dark px-6 py-6 text-white sm:px-8 sm:py-8">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(140px,0.7fr)] md:items-start md:gap-x-8 lg:gap-x-12">
        <a
          className="mx-auto block w-full max-w-[280px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange md:mx-0 md:mt-1 md:ml-4"
          href="#inicio"
          aria-label="SACIM — início"
        >
          <img className="h-auto w-full" src={sacimLogo} alt="SACIM" />
        </a>

        <address className="mx-auto w-full max-w-sm not-italic md:mx-0 md:max-w-none">
          <ul className="m-0 grid list-none gap-3 p-0 text-sm sm:text-base">
            <li className="flex items-start gap-3 sm:items-center">
              <svg
                className="mt-0.5 size-5 shrink-0 text-sacim-yellow sm:mt-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>
                <strong className="font-display text-sacim-yellow">Sala da SACIM:</strong>{" "}
                Sala 6-301, ICMC
              </span>
            </li>
            <li className="flex items-start gap-3 sm:items-center">
              <svg
                className="mt-0.5 size-5 shrink-0 text-sacim-yellow sm:mt-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" />
              </svg>
              <span>
                <strong className="font-display text-sacim-yellow">Instagram:</strong>{" "}
                <a
                  className="underline-offset-4 hover:text-sacim-yellow hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange"
                  href="https://www.instagram.com/sacim.caaso/"
                  target="_blank"
                  rel="noreferrer"
                >
                  @sacim.caaso
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3 sm:items-center">
              <svg
                className="mt-0.5 size-5 shrink-0 text-sacim-yellow sm:mt-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>
                <strong className="font-display text-sacim-yellow">Email:</strong>{" "}
                <a
                  className="underline-offset-4 hover:text-sacim-yellow hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange"
                  href="mailto:sacim.caaso@gmail.com"
                >
                  sacim.caaso@gmail.com
                </a>
              </span>
            </li>
          </ul>
        </address>

        <div className="flex flex-col items-center gap-3 text-center md:items-center md:pt-1 lg:items-end lg:text-right">
          <p className="m-0 text-sm leading-tight sm:text-base">
            Nos siga nas
            <br />
            redes sociais!
          </p>
          <a
            className="rounded-md p-1 text-white transition-colors hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none"
            href="https://www.instagram.com/sacim.caaso/"
            target="_blank"
            rel="noreferrer"
            aria-label="Siga a SACIM no Instagram"
          >
            <svg
              className="size-9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 grid max-w-[1240px] gap-2 border-t border-white/15 pt-4 text-center text-sm md:grid-cols-2 md:items-center md:text-left">
        <p className="m-0">© {new Date().getFullYear()} SACIM — ICMC USP</p>
        <p className="m-0 md:text-right">
          Produzido por <span className="italic">USPCodelab Sanca</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
