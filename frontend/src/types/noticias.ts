//estrutura do molde de noticias
export interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  conteudo?: string; 
  imagemUrl: string;
  slug?: string;//texto amigável para a URL --> não obrigatorio
}