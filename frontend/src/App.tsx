import "./App.css";
import Button from "./components/ui/button";

const colors = [
  { name: "Navy", role: "Primária", value: "#191464", colorClass: "bg-sacim-blue-dark text-white" },
  { name: "Slate", role: "Secundária", value: "#323C41", colorClass: "bg-sacim-gray-dark text-white" },
  { name: "Yellow", role: "Destaque", value: "#FFDB00", colorClass: "bg-sacim-yellow text-sacim-blue-dark" },
  { name: "Blue", role: "Azul claro", value: "#1E95C7", colorClass: "bg-sacim-blue text-white" },
  { name: "Orange", role: "Complementar", value: "#FF9500", colorClass: "bg-sacim-orange text-sacim-blue-dark" },
  { name: "Sage", role: "Neutro", value: "#A4A48C", colorClass: "bg-sacim-gray text-sacim-blue-dark" },
];

const fontWeights = [
  { name: "ExtraLight", weight: 200, className: "font-extralight", sample: "O design começa com a escolha das palavras." },
  { name: "Light", weight: 300, className: "font-light", sample: "Tipografia é a arte de compor tipos com elegância." },
  { name: "Regular", weight: 400, className: "font-normal", sample: "A boa leitura depende de ritmo, espaço e hierarquia." },
  { name: "Medium", weight: 500, className: "font-medium", sample: "Cada peso comunica uma intenção diferente ao leitor." },
  { name: "SemiBold", weight: 600, className: "font-semibold", sample: "Hierarquia visual orienta o olhar pelo conteúdo." },
  { name: "Bold", weight: 700, className: "font-bold", sample: "Destaque os pontos mais importantes da mensagem." },
  { name: "ExtraBold", weight: 800, className: "font-extrabold", sample: "Força e presença para títulos de alto impacto." },
  { name: "Black", weight: 900, className: "font-black", sample: "Máximo peso. Máxima atenção." },
];


function App() {
  return (
    <main className="identity-page">

      <section className="intro" id="inicio" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Secretaria Acadêmica da Computação, Informática, Matemática e Estatística</p>
          <h1 id="page-title">Identidade visual</h1>
          <p className="intro-copy">
            Uma linguagem visual feita para comunicar com clareza, personalidade e acolhimento.
          </p>
          <Button className="mt-6 text-lg">
            Conheça mais sobre a SACIM
          </Button>
        </div>
      </section>

      <section className="identity-section color-section" aria-labelledby="colors-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Paleta</p>
            <h2 id="colors-title">Cores</h2>
          </div>
          <p className="section-description">
            Tons principais e complementares para uma identidade viva e consistente.
          </p>
        </div>

        <div className="color-grid">
          {colors.map((color) => (
            <article className={`color-card ${color.colorClass}`} key={color.name}>
              <div className="color-card-top">
                <span className="color-name">{color.name}</span>
                <span className="color-swatch" aria-hidden="true" />
              </div>
              <div className="color-card-bottom">
                <span>{color.role}</span>
                <span className="color-value">{color.value}</span>
              </div>
            </article>
          ))}
        </div>

      </section>

      <section className="identity-section typography-section" aria-labelledby="type-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / Tipografia</p>
            <h2 id="type-title">Uma voz para cada mensagem</h2>
          </div>
          <p className="section-description">
            Duas famílias tipográficas que equilibram expressão e legibilidade.
          </p>
        </div>

        <div className="font-feature">
          <div className="font-feature-heading">
            <div>
              <span className="font-category">Primária</span>
              <span className="font-family-name">Francois One · Regular 400</span>
            </div>
            <span className="font-use">Para títulos e chamadas</span>
          </div>
          <div className="display-samples">
            <div className="display-label">
              <span>Display — 48px</span>
              <span>H1 — 36px</span>
              <span>H2 — 28px</span>
              <span>H3 — 22px</span>
              <span>H4 — 18px</span>
            </div>
            <div className="display-type">
              <p className="display-size">Tipografia</p>
              <p className="heading-size heading-one">Título principal</p>
              <p className="heading-size heading-two">Subtítulo de seção</p>
              <p className="heading-size heading-three">Cabeçalho terciário</p>
              <p className="heading-size heading-four">Chamada de destaque</p>
            </div>
          </div>
        </div>

        <div className="font-feature secondary-font">
          <div className="font-feature-heading">
            <div>
              <span className="font-category">Secundária</span>
              <span className="font-family-name">Nunito · 8 pesos</span>
            </div>
            <span className="font-use">Para textos e informações</span>
          </div>
          <div className="weight-list">
            {fontWeights.map((font) => (
              <div className="weight-row" key={font.name}>
                <span className="weight-label">
                  {font.name} · {font.weight}
                </span>
                <span className={`weight-sample ${font.className}`}>
                  {font.sample}
                </span>
              </div>
            ))}
          </div>
          <div className="nunito-specimen" aria-label="Nunito em diferentes pesos">
            {fontWeights.map((font) => (
              <span className={font.className} key={font.weight}>
                Nunito
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>SACIM</span>
        <span>Identidade visual</span>
      </footer>
    </main>
  );
}

export default App;
