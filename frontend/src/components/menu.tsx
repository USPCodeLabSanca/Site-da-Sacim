import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import sacimLogo from "../assets/sacim-logo1.png";

const institutionalLinks = [
  { label: "Sobre a SACIM", href: "/about" },
  { label: "História", href: "/history" },
  { label: "Diretoria", href: "/board" },
];

function Menu() {
  const [isInstitutionalOpen, setIsInstitutionalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function closeMenus() {
    setIsInstitutionalOpen(false);
    setIsMobileMenuOpen(false);
  }

  function openInstitutionalMenuOnHover() {
    if (window.matchMedia("(hover: hover)").matches) {
      setIsInstitutionalOpen(true);
    }
  }

  function closeInstitutionalMenuOnLeave() {
    if (window.matchMedia("(hover: hover)").matches) {
      setIsInstitutionalOpen(false);
    }
  }

  function handleInstitutionalClick() {
    const canHover = window.matchMedia("(hover: hover)").matches;
    setIsInstitutionalOpen((isOpen) => canHover || !isOpen);
  }

  return (
    <header className="relative z-10 w-full bg-sacim-blue-dark">
      <nav
        className="mx-auto flex w-[calc(100%_-_2rem)] max-w-[1240px] flex-wrap items-center justify-between gap-x-6 md:min-h-16 md:w-[calc(100%_-_4rem)] md:flex-nowrap"
        aria-label="Navegação principal"
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenus();
        }}
      >
        <Link
          className="shrink-0 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange"
          to="/"
          aria-label="SACIM — início"
          onClick={closeMenus}
        >
          <img
            className="h-8 w-auto object-contain md:h-9"
            src={sacimLogo}
            alt="SACIM"
          />
        </Link>

        <button
          className="flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sacim-orange motion-reduce:transition-none md:hidden"
          type="button"
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span className="sr-only">
            {isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          </span>
          <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`h-0.5 w-full rounded bg-current transition-transform motion-reduce:transition-none ${
                isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition-opacity motion-reduce:transition-none ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition-transform motion-reduce:transition-none ${
                isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        <ul
          className={`${isMobileMenuOpen ? "flex" : "hidden"} order-3 m-0 w-full list-none flex-col gap-1 border-t border-white/15 py-2 pl-0 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-[26px] md:border-0 md:py-0`}
          id="primary-navigation"
        >
          <li className="w-full md:w-auto">
            <NavLink
              className="inline-flex min-h-11 w-full items-center whitespace-nowrap px-3 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none md:min-h-16 md:w-auto md:px-0 md:text-[13px]"
              to="/"
              onClick={closeMenus}
            >
              Início
            </NavLink>
          </li>
          <li
            className="relative w-full md:w-auto"
            onMouseEnter={openInstitutionalMenuOnHover}
            onMouseLeave={closeInstitutionalMenuOnLeave}
          >
            <div className="flex min-h-11 items-center md:min-h-16">
              <NavLink
                className="inline-flex min-h-11 flex-1 items-center whitespace-nowrap px-3 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none md:min-h-16 md:flex-none md:px-0 md:text-[13px]"
                to="/institutional"
                onClick={closeMenus}
              >
                Institucional
              </NavLink>
              <button
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent text-white transition-colors duration-[160ms] hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sacim-orange motion-reduce:transition-none md:size-6"
                type="button"
                aria-label={isInstitutionalOpen ? "Fechar submenu institucional" : "Abrir submenu institucional"}
                aria-expanded={isInstitutionalOpen}
                aria-controls="institutional-submenu"
                onClick={handleInstitutionalClick}
              >
                <span
                  className={`size-[7px] border-r border-b border-current transition-transform duration-[160ms] motion-reduce:transition-none ${isInstitutionalOpen
                      ? "translate-y-0.5 rotate-[225deg]"
                      : "-translate-y-0.5 rotate-45"
                    }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            {isInstitutionalOpen && (
              <ul
                className="m-0 list-none border-l border-sacim-yellow/40 py-1 pl-3 md:absolute md:top-full md:left-[-16px] md:z-10 md:mt-0 md:w-max md:min-w-[180px] md:border-0 md:bg-sacim-blue-dark md:py-[9px] md:pl-0 md:shadow-[0_8px_18px_rgb(0_0_0_/_18%)]"
                id="institutional-submenu"
              >
                {institutionalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      className="block px-3 py-2 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sacim-orange motion-reduce:transition-none md:px-4 md:py-[9px] md:text-[13px]"
                      to={link.href}
                      onClick={closeMenus}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li className="w-full md:w-auto">
            <NavLink
              className="inline-flex min-h-11 w-full items-center whitespace-nowrap px-3 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none md:min-h-16 md:w-auto md:px-0 md:text-[13px]"
              to="/student-guide"
              onClick={closeMenus}
            >
              Guia do aluno
            </NavLink>
          </li>
          <li className="w-full md:w-auto">
            <NavLink
              className="inline-flex min-h-11 w-full items-center whitespace-nowrap px-3 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none md:min-h-16 md:w-auto md:px-0 md:text-[13px]"
              to="/news"
              onClick={closeMenus}
            >
              Notícias
            </NavLink>
          </li>
          <li className="w-full md:w-auto">
            <Link
              className="inline-flex min-h-11 w-full items-center whitespace-nowrap px-3 font-sans text-sm font-bold text-white no-underline transition-colors duration-[160ms] hover:text-sacim-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sacim-orange motion-reduce:transition-none md:min-h-16 md:w-auto md:px-0 md:text-[13px]"
              to="/store"
              onClick={closeMenus}
            >
              Loja
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Menu;
