import tuscaCapa from "../assets/products/tusca-capa.png";
import coleteTusca from "../assets/products/colete-tusca.png";
import cortaVentoTusca from "../assets/products/corta-vento-tusca.png";
import canecaTiranteTusca from "../assets/products/caneca-tirante-tusca.png";
import tattoosTusca from "../assets/products/tattoos-tusca.png";
import kitBixo2026 from "../assets/products/kit-bixo-2026.png";
import camisetasBixoVeterano from "../assets/products/camisetas-bixo-veterano.png";
import tiranteCanecaEcobagUsp from "../assets/products/tirante-caneca-ecobag-usp.png";
import cartelaAdesivosJardimSecreto from "../assets/products/cartela-adesivos-jardim-secreto.png";
import adesivosHolograficosBottons from "../assets/products/adesivos-holograficos-bottons.png";
import moletomConcursoIcmc from "../assets/products/moletom-concurso-icmc.png";
import moletonsCangurUsp from "../assets/products/moletons-canguru-usp.png";
import camisetaFibonacci from "../assets/products/camiseta-fibonacci.png";
import camisetaFibonacciDetalhe from "../assets/products/camiseta-fibonacci-detalhe.png";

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
    slug: "camiseta-bixo-2026",
    category: "Vestuário",
    name: "Camiseta Bixo 2026",
    price: 59.90,
    description: "Camiseta amarela \"Bixo 2026 USP ICMC\", com a caveira leitora, o tucano e o teiú desenhados em preto, e o nome do Instituto de Ciências Matemáticas e de Computação logo abaixo. A peça oficial de quem chegou em 2026, para usar na recepção, nas aulas e nos eventos.",
    images: [camisetasBixoVeterano],
  },
  {
    slug: "caneca-sacim-no-tusca",
    category: "Acessórios",
    name: "Caneca SACIM no Tusca 750 ml",
    price: 39.90,
    description: "Caneca preta de 750 ml com alça, estampada com o logotipo \"SACIM no Tusca\" e a caveira em amarelo. Grande, resistente e pronta para qualquer festa ou república: cabe bastante de tudo o que você quiser brindar.",
    images: [canecaTiranteTusca],
  },
  {
    slug: "moletom-canguru-usp-preto",
    category: "Vestuário",
    name: "Moletom Canguru USP Preto",
    price: 169.90,
    description: "Moletom canguru preto com capuz e bolso frontal, com o bordado \"ICMC USP São Carlos 1971\" em branco e dourado e cordão amarelo. O número da turma fica na manga. Quentinho, resistente e com cara de atlética.",
    images: [moletonsCangurUsp],
  },
  {
    slug: "kit-bixo-2026",
    category: "Coleção",
    name: "Kit Bixo 2026",
    price: 139.90,
    description: "Kit de boas-vindas da SACIM para os bixos de 2026, com a camiseta amarela \"Bixo 2026 USP ICMC\", a caneca amarela, o tirante, a ecobag, a cartela de 6 adesivos do Jardim Secreto, os adesivos holográficos (PC e Fred) e os dois bottons (PC e Teiú). Tudo com a arte \"USP São Carlos\" para começar a vida universitária bem equipado, e mais barato do que levar os itens separados.",
    images: [kitBixo2026, camisetasBixoVeterano, tiranteCanecaEcobagUsp, cartelaAdesivosJardimSecreto, adesivosHolograficosBottons],
  },
  {
    slug: "botton-pc",
    category: "Acessórios",
    name: "Botton PC",
    price: 6.00,
    description: "Botton de 58 mm com o gambá sobre o computador \"USP São Carlos\" em tons de amarelo. Para a mochila, a jaqueta ou o boné, com alfinete e fecho resistente.",
    images: [adesivosHolograficosBottons],
  },
  {
    slug: "cartela-adesivos-jardim-secreto",
    category: "Papelaria",
    name: "Cartela de Adesivos Jardim Secreto",
    price: 12.00,
    description: "Cartela com 6 adesivos coloridos do Jardim Secreto do campus: o tucano, o gambá, o teiú, a barata do \"SACIM!\", e a calculadora com o balão \"ICMC\". Para decorar notebook, caderno, garrafa e tudo o que você tem na mochila.",
    images: [cartelaAdesivosJardimSecreto],
  },
  {
    slug: "camiseta-fibonacci",
    category: "Vestuário",
    name: "Camiseta Fibonacci",
    price: 79.90,
    description: "Camiseta off-white, de modelagem solta, com um pequeno logotipo colorido da SACIM no peito e uma arte grande nas costas: a espiral de Fibonacci formando um náutilo neon sobre um padrão geométrico em degradê. Para quem gosta de matemática e de cores.",
    images: [camisetaFibonacci, camisetaFibonacciDetalhe],
  },
  {
    slug: "ecobag-usp-sao-carlos",
    category: "Acessórios",
    name: "Ecobag USP São Carlos",
    price: 29.90,
    description: "Ecobag de algodão cru com alças longas, com a estampa \"USP São Carlos\" do gambá e do computador em preto. Espaçosa e resistente, leva livros, cadernos e o almoço do dia, e substitui as sacolinhas plásticas do dia a dia.",
    images: [tiranteCanecaEcobagUsp],
  },
  {
    slug: "adesivo-holografico-pc",
    category: "Papelaria",
    name: "Adesivo Holográfico PC",
    price: 8.00,
    description: "Adesivo holográfico recortado com o gambá sobre o computador \"USP São Carlos\" desenhado em preto, com reflexos coloridos que mudam de acordo com a luz. Para dar um brilho especial ao notebook ou à garrafa.",
    images: [adesivosHolograficosBottons],
  },
  {
    slug: "moletom-brasao-icmc-preto",
    category: "Vestuário",
    name: "Moletom Brasão ICMC Preto",
    price: 149.90,
    description: "Moletom preto de gola alta, com o brasão \"ICMC · USP\" em cinza nas costas, composto por engrenagens, bússola e circuitos, e a faixa \"Curso\" para personalizar com o seu curso. Desenho vencedor do concurso de moletons da SACIM 2026, criado por Quézia Gonçalves.",
    images: [moletomConcursoIcmc],
  },
  {
    slug: "tirante-sacim",
    category: "Acessórios",
    name: "Tirante SACIM",
    price: 19.90,
    description: "Tirante amarelo e preto da SACIM, com o logotipo da atlética e a arte dos bixos repetidos ao longo da fita. Para a carteirinha, as chaves e o crachá de eventos, sempre à mão e com a cara da turma.",
    images: [tiranteCanecaEcobagUsp],
  },
  {
    slug: "kit-caneca-e-tirante-tusca",
    category: "Coleção",
    name: "Kit Caneca e Tirante SACIM no Tusca",
    price: 54.90,
    description: "Kit com a caneca preta de 750 ml e o tirante \"SACIM no Tusca\", combinando a mesma arte em amarelo e preto. Uma dupla prática para as festas e jogos do Tusca, mais em conta do que comprar as duas peças separadamente.",
    images: [canecaTiranteTusca],
  },
  {
    slug: "cartela-tattoos-sacim-no-tusca",
    category: "Papelaria",
    name: "Cartela de Tattoos SACIM no Tusca",
    price: 9.90,
    description: "Cartela com quatro tatuagens temporárias da SACIM no Tusca: o lagarto enrolado, o logotipo da atlética, a cabeça de porco \"Raça Caaso\" e o caju \"Caaso\" com jacaré. Para colorir o rosto e os braços na torcida, sem compromisso: saem com água e sabão.",
    images: [tattoosTusca],
  },
  {
    slug: "camiseta-veterano-2026",
    category: "Vestuário",
    name: "Camiseta Veterano 2026",
    price: 59.90,
    description: "Camiseta preta \"Veterano 2026 USP ICMC\", com a mesma arte da caveira leitora, do tucano e do teiú, desta vez em amarelo. Para os veteranos que querem mostrar que já viram muita história por aqui, e combinar com os bixos amarelos.",
    images: [camisetasBixoVeterano],
  },
  {
    slug: "caneca-usp-sao-carlos",
    category: "Acessórios",
    name: "Caneca USP São Carlos",
    price: 39.90,
    description: "Caneca amarela com alça, estampada em preto com o gambá em cima do computador e o letreiro \"USP São Carlos\". Um clássico para o café das manhãs de estudo, a água da bancada e as pausas entre as aulas.",
    images: [tiranteCanecaEcobagUsp],
  },
  {
    slug: "moletom-icmc-1971-off-white",
    category: "Vestuário",
    name: "Moletom Brasão ICMC Off-White",
    price: 149.90,
    description: "Moletom off-white com gola alta e meio zíper dourado, com o bordado \"ICMC 1971\" em dourado no peito. Desenho vencedor do concurso de moletons da SACIM 2026, criado por Quézia Gonçalves, em uma versão clara e elegante.",
    images: [moletomConcursoIcmc],
  },
  {
    slug: "kit-adesivos-e-bottons",
    category: "Coleção",
    name: "Kit Adesivos e Bottons",
    price: 25.00,
    description: "Kit com o adesivo holográfico do PC, o adesivo holográfico do Fred e os bottons do PC e do Teiú. Quatro itens da arte \"USP São Carlos\" para decorar a mochila e o notebook, por menos do que se comprados avulsos.",
    images: [adesivosHolograficosBottons],
  },
  {
    slug: "botton-teius",
    category: "Acessórios",
    name: "Botton Teiú",
    price: 6.00,
    description: "Botton de 58 mm com o teiú, o lagarto mais famoso do campus, em fundo verde. Para colecionar com o botton do PC, na mochila ou na jaqueta, e mostrar o carinho pelo Jardim Secreto.",
    images: [adesivosHolograficosBottons],
  },
  {
    slug: "adesivo-holografico-fred",
    category: "Papelaria",
    name: "Adesivo Holográfico do Fred",
    price: 8.00,
    description: "Adesivo holográfico do Fred, a caveira encapuzada que não ouve a palavra \"cálculo\" há anos. Recortado no formato do desenho, com reflexos coloridos, é a cara de quem vive de prova em prova.",
    images: [adesivosHolograficosBottons],
  },
  {
    slug: "tirante-sacim-no-tusca",
    category: "Acessórios",
    name: "Tirante SACIM no Tusca",
    price: 19.90,
    description: "Tirante preto com estampa amarela \"SACIM no Tusca\" repetida ao longo de toda a fita, com o símbolo da atlética entre os logotipos. Serve para carregar a carteirinha, as chaves e o ingresso do evento, e fica ótimo combinado com a caneca.",
    images: [canecaTiranteTusca],
  },
  {
    slug: "colete-sacim-no-tusca",
    category: "Vestuário",
    name: "Colete SACIM no Tusca",
    price: 69.90,
    description: "Colete preto da SACIM para o Tusca, com estampa amarela nos dois lados: a Raça Caaso nas costas e o \"SACIM no Tusca\" com a hashtag #XupaFederal na frente. Leve e solto, é a peça ideal para jogos, torcida e festas, e deixa a atlética em evidência em qualquer arquibancada.",
    images: [coleteTusca],
    soldOut: true,
  },
  {
    slug: "kit-veterano-2026",
    category: "Coleção",
    name: "Kit Veterano 2026",
    price: 139.90,
    description: "Kit da SACIM para os veteranos de 2026, com a camiseta preta \"Veterano 2026 USP ICMC\", a caneca amarela, o tirante, a ecobag, a cartela de 6 adesivos do Jardim Secreto, os adesivos holográficos (PC e Fred) e os dois bottons (PC e Teiú). Para quem já conhece a casa e quer a lembrança completa do ano, por menos do que nas peças avulsas.",
    images: [kitBixo2026, camisetasBixoVeterano, tiranteCanecaEcobagUsp, cartelaAdesivosJardimSecreto, adesivosHolograficosBottons],
    soldOut: true,
  },
  {
    slug: "corta-vento-sacim-no-tusca",
    category: "Vestuário",
    name: "Corta-vento SACIM no Tusca",
    price: 149.90,
    description: "Corta-vento preto da SACIM no Tusca, com capuz e zíper frontal. Nas costas, a caveira \"Tusca\" com o nome da atlética e a hashtag #RaçaCaaso em amarelo; na frente, o emblema da SACIM discretamente bordado. Ótimo para dias de vento, de chuva e de jogo, dentro e fora da universidade.",
    images: [cortaVentoTusca],
    soldOut: true,
  },
  {
    slug: "moletom-canguru-usp-rosa",
    category: "Vestuário",
    name: "Moletom Canguru USP Rosa",
    price: 169.90,
    description: "Moletom canguru rosa com capuz e bolso frontal, com o bordado \"ICMC USP São Carlos 1971\" em branco e rosa-escuro, cordão vinho e o número da turma na manga. Versão colorida para quem quer destacar a identidade da atlética.",
    images: [moletonsCangurUsp],
    soldOut: true,
  },
  {
    slug: "kit-sacim-no-tusca",
    category: "Coleção",
    name: "Kit SACIM no Tusca",
    price: 249.90,
    description: "Kit completo da SACIM para o Tusca, reunindo o colete, o corta-vento e a caneca preta de 750 ml com a arte exclusiva \"SACIM no Tusca\" e o grito #RaçaCaaso. Peças para torcer, aquecer e brindar com a atlética, com a mesma identidade preta e amarela do início ao fim. Comprando o kit, você paga menos do que nas peças avulsas.",
    images: [tuscaCapa, coleteTusca, cortaVentoTusca, canecaTiranteTusca],
    soldOut: true,
  },
];

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
