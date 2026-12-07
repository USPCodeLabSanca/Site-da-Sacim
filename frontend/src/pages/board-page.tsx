import MemberCard from "../components/member-card";

import vidigal from "../assets/members/vidigal_sacim.jpeg";
import darroca from "../assets/members/darroca_sacim.jpeg";

import ruri from "../assets/members/ruri_sacim.jpeg";
import gabriel from "../assets/members/gabriel_rodrigues_sacim.jpeg";
import calango from "../assets/members/calango_sacim.jpeg";
import arthur from "../assets/members/arthur_sacim.jpeg";
import carraro from "../assets/members/carraro_sacim.jpeg"; 
import amalia from "../assets/members/amalia_sacim.jpeg"; 
import beatriz from "../assets/members/beatriz_sacim.jpeg";

const leadership = [
  { name: "Vidigal", course: "BCC 025", role: "Presidente", picture: vidigal },
  { name: "Darroca", course: "BCC 024", role: "Vice-presidente", picture: darroca },
];

const members = [
  { name: "Ruri", course: "BCDados", role: "Membro", picture: ruri },
  { name: "Gabriel Rodrigues", course: "BMCC 024", role: "Membro", picture: gabriel },
  { name: "Calango", course: "BCC 025", role: "Membro", picture: calango },
  { name: "Arthur", course: "BCC 025", role: "Membro", picture: arthur },
  { name: "Carraro", course: "BCC 025", role: "Membro", picture: carraro },
];

const assistants = [
  { name: "Amália Melo", course: "BSI", role: "Auxiliar", picture: amalia },
  { name: "Beatriz", course: "BMCC 023", role: "Auxiliar", picture: beatriz },
];

function BoardPage() {
  return (
    <main className="min-h-[55vh] px-4 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[1240px]">
        <section aria-labelledby="board-title">
          <h1
            id="board-title"
            className="mb-3 text-3xl uppercase text-sacim-blue-dark sm:text-4xl"
          >
            Diretoria e Gestão
          </h1>
          <p className="max-w-5xl text-sm leading-7 text-sacim-gray-dark">
            A SACIM é construída por estudantes que trabalham para representar e
            apoiar a comunidade dos cursos de Computação, Informática, Matemática
            e Estatística. As gestões da SACIM são anuais e começam por volta da segunda quinzena de novembro. 
            Confira abaixo a composição da diretoria da SACIM de 2026:
          </p>
        </section>

        <section className="mt-10" aria-labelledby="management-title">
          <h2
            id="management-title"
            className="mb-6 text-center text-2xl uppercase text-sacim-blue-dark sm:text-3xl"
          >
            Gestão 2026
          </h2>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-8">
            {leadership.map((member) => (
              <MemberCard key={member.name} {...member} featured />
            ))}
          </div>
          <div
            className="mt-8 flex flex-wrap justify-center gap-5 border-t border-sacim-gray/30 pt-8 sm:gap-8"
            aria-label="Membros da gestão"
          >
            {members.map((member) => (
              <MemberCard key={member.name} {...member} />
            ))}
          </div>
          <div
            className="mt-8 flex flex-wrap justify-center gap-5 border-t border-sacim-gray/30 pt-8 sm:gap-8"
            aria-label="Auxiliares da gestão"
          >
            {assistants.map((member) => (
              <MemberCard key={member.name} {...member} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default BoardPage;
