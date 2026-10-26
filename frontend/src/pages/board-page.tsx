import MemberCard from "../components/member-card";

const leadership = [
  { name: "Vidigal", course: "BCC 025", role: "Presidente" },
  { name: "Darroca", course: "BCC 024", role: "Vice-presidente" },
];

const members = [
  { name: "Ruri", course: "BCDados", role: "Membro" },
  { name: "Gabriel Rodrigues", course: "BMCC 024", role: "Membro" },
  { name: "Calango", course: "BCC 025", role: "Membro" },
  { name: "Arthur", course: "BCC 025", role: "Membro" },
  { name: "Carraro", course: "BCC 025", role: "Membro" },
];

const assistants = [
  { name: "Amália Melo", course: "BSI", role: "Auxiliar" },
  { name: "Beatriz", course: "BMCC 023", role: "Auxiliar" },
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
            e Estatística. Conheça as pessoas que fazem parte da gestão atual.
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
