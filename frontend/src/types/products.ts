import camisetaImg1 from "../assets/camisa-exemplo-loja.png";
import camisetaImg2 from "../assets/camisa-exemplo-loja.png";
import camisetaImg3 from "../assets/camisa-exemplo-loja.png";
// ... importe as demais imagens que for usar

export type Product = {
  slug: string;
  category: string;
  name: string;
  price: string;
  description: string;
  images: string[];
  soldOut?: boolean;
};

export const products: Product[] = [
  {
    slug: "camiseta-sacim",
    category: "Vestuário",
    name: "Camiseta SACIM",
    price: "R$ 59,90",
    description: "Camiseta oficial da SACIM, feita em algodão macio e de alta qualidade, ideal para as aulas e os eventos da atlética. O tecido é leve e respirável, e a estampa com a identidade visual da SACIM mantém as cores mesmo após muitas lavagens. Com modelagem unissex e vários tamanhos, é perfeita para jogos, calourada e festas, e para presentear amigos que fazem parte da nossa história.",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "caneca-oficial",
    category: "Acessórios",
    name: "Caneca Oficial",
    price: "R$ 34,90",
    description: "Caneca oficial da SACIM, ideal para acompanhar suas manhãs de estudo, noites de estágio e pausas entre as aulas. Feita em cerâmica resistente, com acabamento brilhante, comporta café, chá, chocolate quente ou o que você preferir. A estampa tem impressão de alta qualidade, que preserva as cores mesmo com o uso frequente. Ótima para usar em casa ou na república, e um presente especial para a comunidade.",
    images: [camisetaImg1],
  },
  {
    slug: "agenda-academica",
    category: "Papelaria",
    name: "Agenda Acadêmica",
    price: "R$ 42,00",
    description: "Agenda acadêmica oficial da SACIM, criada para organizar a rotina universitária com praticidade e estilo. Traz calendário completo do ano letivo, espaços amplos para provas, trabalhos e compromissos, além de páginas extras para planejamento semanal e anotações livres. A capa é resistente e o papel de boa gramatura evita que a tinta atravesse as folhas. Compacta e leve, cabe na mochila e mantém estudos e prazos sempre em dia.",
    images: [camisetaImg1],
    soldOut: true,
  },
  {
    slug: "kit-bixo",
    category: "Coleção",
    name: "Kit Bixo",
    price: "R$ 89,00",
    description: "Kit de boas-vindas da SACIM para calouros, preparado com carinho para receber quem começa a jornada na universidade. Reúne itens oficiais selecionados para marcar o início da vida acadêmica, combinando peças úteis no dia a dia com o visual da nossa atlética. Além de sair mais em conta do que comprar separado, você já entra na comunidade equipado e se sente parte da turma desde o primeiro dia.",
    images: [camisetaImg1],
  },
  {
    slug: "kit-veterano",
    category: "Coleção",
    name: "Kit Veterano",
    price: "R$ 89,00",
    description: "Kit comemorativo da SACIM para veteranos, criado para celebrar a trajetória de quem já viveu muitas histórias dentro e fora da sala de aula. Reúne itens oficiais duráveis e confortáveis, com a identidade visual da atlética. Ideal para eventos, jogos, festas e encontros com os amigos de curso, ou como lembrança desse período marcante. Comprando o kit, você paga menos do que nos itens avulsos e apoia a SACIM.",
    images: [camisetaImg1],
  },
];