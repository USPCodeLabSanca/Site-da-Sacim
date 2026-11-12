import camisetaImg1 from "../assets/camisa-exemplo-loja.png";
import camisetaImg2 from "../assets/camisa-exemplo-loja.png";
import camisetaImg3 from "../assets/camisa-exemplo-loja.png";
// ... importe as demais imagens que for usar

export type Product = {
  slug: string;
  category: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  soldOut?: boolean;
};

export const products: Product[] = [
  {
    slug: "camiseta-sacim",
    category: "Vestuário",
    name: "Camiseta SACIM",
    price: 59.90,
    description: "Camiseta oficial da SACIM, feita em algodão macio e de alta qualidade, ideal para as aulas e os eventos da atlética. O tecido é leve e respirável, e a estampa com a identidade visual da SACIM mantém as cores mesmo após muitas lavagens. Com modelagem unissex e vários tamanhos, é perfeita para jogos, calourada e festas, e para presentear amigos que fazem parte da nossa história.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "caneca-oficial",
    category: "Acessórios",
    name: "Caneca Oficial",
    price: 34.90,
    description: "Caneca oficial da SACIM, ideal para acompanhar suas manhãs de estudo, noites de estágio e pausas entre as aulas. Feita em cerâmica resistente, com acabamento brilhante, comporta café, chá, chocolate quente ou o que você preferir. A estampa tem impressão de alta qualidade, que preserva as cores mesmo com o uso frequente. Ótima para usar em casa ou na república, e um presente especial para a comunidade.",
    images: [camisetaImg1],
  },
  {
    slug: "agenda-academica",
    category: "Papelaria",
    name: "Agenda Acadêmica",
    price: 42.00,
    description: "Agenda acadêmica oficial da SACIM, criada para organizar a rotina universitária com praticidade e estilo. Traz calendário completo do ano letivo, espaços amplos para provas, trabalhos e compromissos, além de páginas extras para planejamento semanal e anotações livres. A capa é resistente e o papel de boa gramatura evita que a tinta atravesse as folhas. Compacta e leve, cabe na mochila e mantém estudos e prazos sempre em dia.",
    images: [camisetaImg1],
    soldOut: true,
  },
  {
    slug: "kit-bixo",
    category: "Coleção",
    name: "Kit Bixo",
    price: 89.00,
    description: "Kit de boas-vindas da SACIM para calouros, preparado com carinho para receber quem começa a jornada na universidade. Reúne itens oficiais selecionados para marcar o início da vida acadêmica, combinando peças úteis no dia a dia com o visual da nossa atlética. Além de sair mais em conta do que comprar separado, você já entra na comunidade equipado e se sente parte da turma desde o primeiro dia.",
    images: [camisetaImg1],
  },
  {
    slug: "kit-veterano",
    category: "Coleção",
    name: "Kit Veterano",
    price: 89.00,
    description: "Kit comemorativo da SACIM para veteranos, criado para celebrar a trajetória de quem já viveu muitas histórias dentro e fora da sala de aula. Reúne itens oficiais duráveis e confortáveis, com a identidade visual da atlética. Ideal para eventos, jogos, festas e encontros com os amigos de curso, ou como lembrança desse período marcante. Comprando o kit, você paga menos do que nos itens avulsos e apoia a SACIM.",
    images: [camisetaImg1],
  },
  {
    slug: "camiseta-sacim-azul",
    category: "Vestuário",
    name: "Camiseta SACIM Azul",
    price: 59.90,
    description: "Camiseta oficial da SACIM, feita em algodão macio e de alta qualidade, ideal para as aulas e os eventos da atlética. O tecido é leve e respirável, e a estampa com a identidade visual da SACIM mantém as cores mesmo após muitas lavagens. Com modelagem unissex e vários tamanhos, é perfeita para jogos, calourada e festas, e para presentear amigos que fazem parte da nossa história.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "camiseta-sacim-preta",
    category: "Vestuário",
    name: "Camiseta SACIM Preta",
    price: 59.90,
    description: "Camiseta oficial da SACIM na cor preta, ideal para representar a atlética nas aulas, eventos, jogos e confraternizações. Uma peça versátil para quem quer demonstrar seu orgulho de fazer parte da SACIM.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "moletom-sacim",
    category: "Vestuário",
    name: "Moletom SACIM",
    price: 119.90,
    description: "Moletom oficial da SACIM, ideal para os dias mais frios e para representar a atlética em qualquer ocasião. Uma peça confortável e versátil para acompanhar a rotina universitária e os eventos da comunidade.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "ecobag-sacim",
    category: "Acessórios",
    name: "Ecobag SACIM",
    price: 24.90,
    description: "Ecobag personalizada da SACIM, prática e versátil para transportar livros, cadernos e outros objetos no dia a dia. Uma opção funcional para levar a identidade da atlética por onde você for.",
    images: [camisetaImg1],
  },
  {
    slug: "garrafa-oficial-sacim",
    category: "Acessórios",
    name: "Garrafa Oficial",
    price: 39.90,
    description: "Garrafa oficial da SACIM, ideal para acompanhar a rotina de estudos, treinos e eventos. Uma opção prática para manter sua bebida sempre por perto e demonstrar seu apoio à atlética.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "chaveiro-sacim",
    category: "Acessórios",
    name: "Chaveiro SACIM",
    price: 12.00,
    description: "Chaveiro personalizado da SACIM, perfeito para decorar suas chaves, mochila ou estojo. Um acessório compacto para carregar a identidade da atlética no dia a dia.",
    images: [camisetaImg1],
  },
  {
    slug: "bone-sacim",
    category: "Acessórios",
    name: "Boné SACIM",
    price: 45.00,
    description: "Boné oficial da SACIM, ideal para complementar seu visual e representar a atlética em eventos, jogos e momentos de lazer. Um acessório versátil para o cotidiano universitário.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "caderno-sacim",
    category: "Papelaria",
    name: "Caderno SACIM",
    price: 22.00,
    description: "Caderno personalizado da SACIM, ideal para anotações, organização dos estudos e atividades acadêmicas. Uma opção prática para levar a identidade da atlética para a sala de aula.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "adesivos-sacim",
    category: "Papelaria",
    name: "Adesivos SACIM",
    price: 8.00,
    description: "Coleção de adesivos personalizados da SACIM para decorar notebooks, garrafas, cadernos e outros objetos. Uma maneira simples e divertida de demonstrar seu orgulho pela atlética.",
    images: [camisetaImg1],
  },
  {
    slug: "marca-pagina-sacim",
    category: "Papelaria",
    name: "Marca-página SACIM",
    price: 5.00,
    description: "Marca-página personalizado da SACIM, ideal para acompanhar suas leituras e organizar seus estudos. Um acessório simples e funcional para quem quer levar a atlética também para os momentos de leitura.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "kit-calouro",
    category: "Coleção",
    name: "Kit Calouro",
    price: 75.00,
    description: "Kit especial da SACIM pensado para receber os novos integrantes da comunidade universitária. Uma seleção de produtos da atlética para começar essa nova etapa com identidade, integração e espírito de equipe.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "kit-camiseta-e-caneca",
    category: "Coleção",
    name: "Kit Camiseta e Caneca",
    price: 84.90,
    description: "Kit especial da SACIM que reúne uma camiseta e uma caneca personalizada. Uma combinação para representar a atlética dentro e fora da universidade, além de ser uma ótima opção para presentear.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "caneca-acrilica-sacim",
    category: "Acessórios",
    name: "Caneca Acrílica",
    price: 29.90,
    description: "Caneca acrílica personalizada da SACIM, ideal para utilizar em festas, eventos e confraternizações. Um item prático para aproveitar os momentos com a comunidade da atlética.",
    images: [camisetaImg1],
  },
  {
    slug: "agenda-sacim-2026",
    category: "Papelaria",
    name: "Agenda SACIM 2026",
    price: 42.00,
    description: "Agenda SACIM 2026, ideal para organizar compromissos, prazos acadêmicos, atividades e eventos ao longo do ano. Uma companheira para manter sua rotina universitária mais organizada.",
    images: [camisetaImg1, camisetaImg2],
  },
  {
    slug: "kit-adesivos-e-chaveiro",
    category: "Coleção",
    name: "Kit Adesivos e Chaveiro",
    price: 18.00,
    description: "Kit personalizado da SACIM que reúne adesivos e um chaveiro para você decorar seus objetos e carregar a identidade da atlética no cotidiano. Uma combinação prática para demonstrar seu orgulho pela SACIM.",
    images: [camisetaImg1],
  },
  
];

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
