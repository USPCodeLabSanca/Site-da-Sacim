import StudentGuideCard from "../components/student-guide-card";
import {CalendarDays, MessagesSquare, ScrollText, Hamburger, BusFront, MapPinned, Megaphone } from "lucide-react";

const StudentGuidePage = () => {

  const sizeIcons: number = 48;
  const strokeIcons: number = 1;

  return (
    
    <div className="py-10 px-32 flex flex-col gap-8">
      
      <div className="flex flex-col gap-5 mb-2">
        <h1 className="font-display text-4xl text-sacim-blue-dark">
          GUIA DO ALUNO
        </h1>
        <span className="w-full text-base font-sans text-black">
          Olá universitário do ICMC! Nessa seção, você encontra tudo o que precisa para navegar pelo campus, se organizar nos estudos e conhecer sobre a vida universitária no ICMC.
        </span>
      </div>
      
      {/*first steps*/}
      <div className="flex flex-col items-start gap-3">
        <h3 className="font-display text-2xl text-sacim-blue-dark underline underline-offset-4 decoration-sacim-yellow/70">
          Primeiros passos
        </h3>

        {/*cards*/}
        <div className="grid grid-cols-3 gap-3">
          <StudentGuideCard
            title="Semana de recepção"
            description="Acompanhe a programação da semana de recepção dos bixos!!"
            linkTo="https://www.google.com/?hl=pt_BR" 
            icon={<CalendarDays size={sizeIcons} strokeWidth={strokeIcons} />}
          />
          <StudentGuideCard
            title="Grupos de cursos"
            description="Encontre seus veteranos e colegas de turma nos grupos de Whatsapp e Telegram"
            linkTo="https://docs.google.com/forms/d/e/1FAIpQLScewf4VkS2DEdtjrOgra6eKtPFQNqikyoRPPWaXS-QJWpRtcg/viewform" 
            icon={<MessagesSquare size={sizeIcons} strokeWidth={strokeIcons} />}
          />
          <StudentGuideCard
            title="Estatuto da SACIM"
            description="Conheça mais sobre a SACIM e nossa atuação no ICMC"
            linkTo="https://www.google.com/?hl=pt_BR" 
            icon={<ScrollText size={sizeIcons} strokeWidth={strokeIcons} />}
          />
        </div>
      </div>

      {/*general informations*/}
      <div className="flex flex-col items-start gap-3">
        <h3 className="font-display text-2xl text-sacim-blue-dark underline underline-offset-4 decoration-sacim-yellow/70">
          Vida no campus
        </h3>

        {/*cards*/}
        <div className="grid grid-cols-3 gap-3">
          <StudentGuideCard
            title="Cardapio do bandejao"
            description="Confira o cardápio atualizado do bandejão do C1."
            linkTo="https://prefeitura.sc.usp.br/cardapio/" 
            icon={<Hamburger size={sizeIcons} strokeWidth={strokeIcons} />}
          />
          <StudentGuideCard
            title="Horários dos ônibus"
            description="Linhas e horários dos ônibus de integração entre o Campus 1 e o Campus 2"
            linkTo="https://prefeitura.sc.usp.br/horario-de-onibus-areas-1-e-2/" 
            icon={<BusFront size={sizeIcons} strokeWidth={strokeIcons} />}
          />
          <StudentGuideCard
            title="Mapa do campus"
            description="Localize-se na USP São Carlos."
            linkTo="https://drive.google.com/file/d/18JbcxW9u8HZZcneRkeWpfITMbFM-nF9o/view" 
            icon={<MapPinned size={sizeIcons} strokeWidth={strokeIcons} />}
          />
          <StudentGuideCard
            title="Matriculas e calendário"
            description="Fique atento aos prazos de matrícula, requerimento e trancamento de disciplinas."
            linkTo="https://drive.google.com/file/d/18JbcxW9u8HZZcneRkeWpfITMbFM-nF9o/view" 
            icon={<CalendarDays size={sizeIcons} strokeWidth={strokeIcons} />}
          />
        </div>

      </div>
      
      {/*comunication chat*/}
      <div className="flex flex-col items-start gap-3">

        <h3 className="font-display text-2xl text-sacim-blue-dark underline underline-offset-4 decoration-sacim-yellow/70">
          Acompanhe de perto as notícias da SACIM
        </h3>

        <StudentGuideCard
          title="Canal de avisos"
          description="Entre no nossso canal de avisos no Telegram."
          linkTo="https://t.me/SACIM" 
          icon={<Megaphone size={sizeIcons} strokeWidth={strokeIcons} />}
        />

      </div>

         
   
    </div>
   
  )
}

export default StudentGuidePage;
