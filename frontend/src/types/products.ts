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
    description: "Camiseta oficial da SACIM em algodão...",
    images: [camisetaImg1, camisetaImg2, camisetaImg3],
  },
  {
    slug: "caneca-oficial",
    category: "Acessórios",
    name: "Caneca Oficial",
    price: "R$ 34,90",
    description: "Caneca oficial da SACIM...",
    images: [camisetaImg1],
  },
  {
    slug: "agenda-academica",
    category: "Papelaria",
    name: "Agenda Acadêmica",
    price: "R$ 42,00",
    description: "Agenda acadêmica oficial...",
    images: [camisetaImg1],
    soldOut: true,
  },
  {
    slug: "kit-bixo",
    category: "Coleção",
    name: "Kit Bixo",
    price: "R$ 89,00",
    description: "Kit de boas-vindas para calouros...",
    images: [camisetaImg1],
  },
  {
    slug: "kit-veterano",
    category: "Coleção",
    name: "Kit Veterano",
    price: "R$ 89,00",
    description: "Kit comemorativo para veteranos...",
    images: [camisetaImg1],
  },
];