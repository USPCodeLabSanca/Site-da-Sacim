import icmcImage from "../assets/icmc-1.jpg";
import sacimLogo from "../assets/sacim-logo2.png";
import Button from "../components/ui/button";

const imagem1: string | null = icmcImage;
const imagem2: string | null = sacimLogo;

const estatutoUrl =
  "https://docs.google.com/document/d/e/2PACX-1vQQ5MXpQIzvn8ONUgvtF56V9DwPBBLCbFLl_XIo3QBZKnB5uHIOOAH2ZN_bdEDTmQgAL-pUbpKEJIvx/pub";

function AboutPage() {

  return(
    <main className="identity-page pb-12">
      <div className="intro -mt-6">
        <h1 className="!text-[36px] !leading-tight !tracking-normal ">
            SOBRE A SACIM
          </h1>
      </div>

      <p className="-mt-12 mb-4 w-full text-justify leading-relaxed text-black">
        A SACIM nasceu em 22 de maio de 2002, quando o ICMC já reunia os cursos
        de Computação, Informática e Matemática e os estudantes sentiam falta de
        uma entidade própria para se organizar. De lá para cá, o Instituto ganhou
        novos cursos, como o Bacharelado em Estatística, criado em 2007, e a
        SACIM cresceu junto, passando a representar uma comunidade cada vez maior
        e mais diversa. Somos uma associação civil sem fins lucrativos,
        independente de partidos políticos e de crenças religiosas, e nenhum
        membro da gestão recebe qualquer remuneração: tudo o que entra é
        investido de volta nos estudantes. No movimento estudantil, reconhecemos
        o CAASO (Centro Acadêmico Armando de Salles Oliveira) e o DCE Livre da
        USP como as entidades que representam os estudantes do campus e da
        universidade.
      </p>

      <section className="mt-12 flex flex-col gap-8 md:flex-row md:items-center">
        <p className="text-justify leading-relaxed text-black">
          Nosso trabalho tem dois lados que caminham juntos. O primeiro é a
          representação: recebemos as reclamações e sugestões dos alunos,
          acompanhamos os representantes discentes na Congregação, na Comissão de
          Graduação e nas coordenações de curso, divulgamos as atas das plenárias
          e defendemos um ensino público, gratuito e de qualidade. O segundo é a
          integração: a Semana de Recepção, as cartilhas dos cursos, as game
          nights, os torneios esportivos e o Intercomp existem para que ninguém
          passe pela graduação sozinho. Afinal, uma comunidade que se conhece e
          convive também se organiza melhor na hora de defender seus interesses.
        </p>

        <div className="h-80 w-full shrink-0 overflow-hidden bg-neutral-300 md:w-[45%]">
          {imagem1 && (
            <img
              src={imagem1}
              alt="Membros da gestão 2026 da SACIM"
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>
      </section>

        <section className="mt-12 flex flex-col gap-8 md:flex-row-reverse md:items-center">
        <p className="text-justify leading-relaxed text-black">
          A instância máxima da SACIM é a Assembleia Geral, aberta a todos os
          estudantes, que se reúne pelo menos duas vezes por gestão: no início do
          ano letivo, para receber os ingressantes, e depois das eleições, para a
          prestação de contas e a passagem de cargos. A Diretoria cuida do dia a
          dia e se divide em Presidência, Comunicação, Institucional, Eventos e
          Esportes. Ela é eleita todo ano, em outubro, por meio de chapas, com
          voto direto e secreto, e qualquer aluno de graduação do ICMC pode se
          candidatar. Para completar, temos uma identidade bem nossa: a esfera
          espiralada como símbolo, uma barata estilizada como mascote e as cores
          amarelo, preto e azul.
        </p>

        <div className="flex h-80 w-full shrink-0 items-center justify-center overflow-hidden bg-sacim-blue-dark p-8 md:w-[45%]">
          {imagem2 && (
            <img
              src={imagem2}
              alt="Logotipo da SACIM com a esfera espiralada"
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </section>
      <section className="mt-14">
      <h2 className="!mb-4 !text-[34px] !leading-tight !tracking-normal">ESTATUTO</h2>
      <p className="text-justify leading-relaxed text-black">
        O Estatuto Social é o documento que define quem somos e como funcionamos:
        nossas finalidades, os direitos e deveres dos integrantes, as atribuições
        da Assembleia Geral, da Diretoria e do Conselho Fiscal, as regras das
        eleições e a forma de cuidar das finanças da entidade. A versão em vigor
        foi aprovada em 2012 e pode ser alterada pela Assembleia Geral, então
        todo estudante tem voz para propor mudanças. Vale a leitura para conhecer
        seus direitos e entender como participar da SACIM.
      </p>
      <a
        href={estatutoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block"
      >
        <Button tabIndex={-1} className="uppercase">
          Ler o estatuto completo
        </Button>
      </a>
      </section>


    </main>
  );
  }

export default AboutPage;