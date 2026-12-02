import type { Noticia } from './noticias';
import camisaImg from '../assets/camisa-exemplo-loja.png';
import jogos from '../assets/imagesgame.jpeg';
import eleicao from '../assets/images.jpeg';
import tusca from '../assets/products/colete-tusca.png';
import tusca2 from '../assets/products/tattoos-tusca.png';
import eleicao2 from '../assets/sacim-eleicao.png';

export const NOTICIAS_MOCK: Noticia[] = [
  {
    id: '1',
    slug: 'vendas-kit-tusca-sacim',
    categoria: 'Vendas',
    data: '26 de setembro de 2026',
    titulo: 'Vendas do Kit TUSCA da SACIM começam amanhã',
    resumo:
      'As vendas do Kit TUSCA da SACIM começam amanhã, às 12h. Garanta seus produtos dentro do prazo e fique atento, pois os itens são limitados!',
    imagemUrl: camisaImg,
    bloco: [
      {
        id: 1,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Para quem já demonstrou interesse',
        texto:
          'Os estudantes que preencheram anteriormente o formulário de interesse não precisam realizar um novo cadastro de interesse. Basta acessar o formulário de compra durante o período de vendas e selecionar os produtos nos tamanhos informados anteriormente.',
        imagens: [],
      },
      {
        id: 2,
        ordem: 2,
        tipoLayout: 'IMAGEM_TEXTO',
        subTitle: 'O que vem no kit',
        texto:
          'O kit deste ano foi pensado para representar o ICMC com muito estilo e conforto durante todos os dias de jogos e festas. Ele acompanha camiseta exclusiva em algodão, caneca personalizada e tirante.',
        imagens: [
          {
            id: 10,
            url: tusca,
            legenda: 'Modelo oficial da camiseta 2026',
            ordem: 1,
          },
        ],
      },
      {
        id: 3,
        ordem: 3,
        tipoLayout: 'TEXTO_IMAGEM',
        subTitle: 'E quem não preencheu o formulário de interesse?',
        texto:
          'Quem não participou da etapa anterior também poderá realizar a compra. Nesse caso, os pedidos serão atendidos por ordem de chegada, conforme a disponibilidade dos produtos.',
        imagens: [
          {
            id: 11,
            url: tusca2,
            legenda: 'Detalhes da estampa',
            ordem: 1,
          },
        ],
      },
      {
        id: 4,
        ordem: 4,
        tipoLayout: 'DUAS_IMAGENS',
        subTitle: 'Anote na agenda',
        texto: null,
        imagens: [
          { id: 12, url: tusca, legenda: 'Visão frontal', ordem: 1 },
          { id: 13, url: tusca2, legenda: 'Visão traseira', ordem: 2 },
        ],
      },
    ],
  },
  {
    id: '2',
    slug: 'game-night-estudantes',
    categoria: 'Eventos',
    data: '26 de setembro de 2026',
    titulo: 'Game Night reúne estudantes para uma noite de diversão',
    resumo:
      'Uma noite especial para reunir os amigos, se divertir e aproveitar diferentes jogos está chegando! A Game Night promete muita interação e descontração para toda a comunidade acadêmica.',
    imagemUrl: jogos,
    bloco: [
      {
        id: 5,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Como vai funcionar',
        texto:
          'Prepare seu grupo de amigos! A Game Night da SACIM contará com jogos de tabuleiro, card games e campeonatos amistosos abertos para todos os alunos do instituto.',
        imagens: [],
      },
      {
        id: 6,
        ordem: 2,
        tipoLayout: 'TEXTO_IMAGEM',
        subTitle: null,
        texto:
          'Teremos mesas dedicadas para partidas rápidas e torneios casuais. Não precisa levar equipamento: os jogos serão disponibilizados no local.',
        imagens: [
          {
            id: 20,
            url: jogos,
            legenda: 'Espaço de integração da Game Night',
            ordem: 1,
          },
        ],
      },
    ],
  },
  {
    id: '3',
    slug: 'eleicoes-sacim-chegando',
    categoria: 'Comunidade',
    data: '26 de setembro de 2026',
    titulo: 'Eleições da SACIM estão chegando',
    resumo:
      'A comunidade acadêmica se prepara para escolher a nova gestão da SACIM. Confira as informações e participe!',
    imagemUrl: eleicao,
    bloco: [
      {
        id: 7,
        ordem: 1,
        tipoLayout: 'TEXTO',
        subTitle: 'Cronograma e participação',
        texto:
          'O processo eleitoral para a próxima gestão da Secretaria Acadêmica já tem data marcada. Confira o edital completo e as propostas das chapas inscritas.',
        imagens: [],
      },
      {
        id: 8,
        ordem: 2,
        tipoLayout: 'IMAGEM_TEXTO',
        subTitle: null,
        texto:
          'Participar das eleições é fundamental para fortalecer a representação discente e os projetos acadêmicos, culturais e sociais do nosso curso.',
        imagens: [
          {
            id: 21,
            url: eleicao2,
            legenda: 'Comunidade acadêmica da SACIM',
            ordem: 1,
          },
        ],
      },
    ],
  },
];