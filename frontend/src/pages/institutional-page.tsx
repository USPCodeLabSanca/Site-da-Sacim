import { Link } from "react-router-dom";
import Button from "../components/ui/button";
import sacimIcon from "/favicon.png";
import icmcImage from "../assets/icmc-2.jpg";

const links = [
  { label: "Quem somos", to: "/about" },
  { label: "História", to: "/history" },
  { label: "Diretoria e gestão", to: "/board" },
];

const institutionalImage: string | null = icmcImage;

function InstitutionalPage() {
  return (
    <main className="identity-page pb-12">
      <div className="intro">
        <div>
          <h1 className="!leading-tight !tracking-normal">
            SACIM: Secretaria Acadêmica do ICMC
          </h1>
          <p className="w-full text-base leading-relaxed text-black">
            A maior secretaria acadêmica da USP São Carlos desde 2002!!
            <br />
            Representamos e apoiamos os estudantes do ICMC garantindo a
            permanência dos alunos com qualidade e dignidade.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-6 mb-6  w-full max-w-lg overflow-hidden bg-neutral-300">
        {institutionalImage && (
          <img
            src={institutionalImage}
            alt="Membros da gestão 2026 da SACIM reunidos"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      <p className="w-full text-justify leading-relaxed text-black">
        Fundada em 22 de maio de 2002, a SACIM (Secretaria Acadêmica da
        Computação, Informática, Matemática e Estatística) é a entidade que
        representa os estudantes de graduação do Instituto de Ciências
        Matemáticas e de Computação da USP, em São Carlos. Apesar do nome, não
        somos a secretaria que cuida de matrículas, requerimentos e documentos
        (isso é com o Serviço de Graduação do ICMC): somos uma associação
        estudantil sem fins lucrativos, feita por alunos e para alunos. E tem
        mais: todo estudante regularmente matriculado em um curso de graduação
        do ICMC já faz parte da SACIM.
        <br />
        <br />
        No dia a dia, levamos as demandas dos estudantes para os espaços de
        decisão do Instituto, trabalhamos junto dos representantes discentes nos
        colegiados e cobramos melhores condições de ensino, salas, laboratórios
        e biblioteca. Também organizamos a Semana de Recepção dos ingressantes,
        game nights, torneios, a participação no Intercomp e muitas outras
        atividades que fazem do ICMC um lugar mais acolhedor. Somos ligados ao
        CAASO e atuamos lado a lado com outras entidades do campus, como a
        SAECOMP, a SACEx e a Atlética, porque acreditamos que a universidade
        fica melhor quando os estudantes se organizam juntos.
      </p>

      <section className="mt-10">
        <h2 className="mb-6 font-display text-[28px] leading-tight text-sacim-blue-dark">
          Conheça mais sobre a SACIM
        </h2>

        <div className="flex flex-wrap gap-5">
          {links.map(({ label, to }) => (
            <Link key={label} to={to} className="inline-block">
              <Button
                variant="primary"
                className="w-72 !justify-start gap-3 uppercase !text-white"
              >
                <img
                  src={sacimIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 object-contain"
                />
                {label}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InstitutionalPage;