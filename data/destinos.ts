export type Destino = {
  id: number;
  nome: string;
  imagem: string;
  descricao: string;
};

export const destinos: Destino[] = [
  { id: 1, nome: "Rio de Janeiro", imagem: "/imagens/rio.svg", descricao: "Praias, montanhas e o Cristo Redentor." },
  { id: 2, nome: "Gramado", imagem: "/imagens/gramado.svg", descricao: "Clima de serra, chocolate e arquitetura europeia." },
  { id: 3, nome: "Salvador", imagem: "/imagens/salvador.svg", descricao: "O Pelourinho, a música e a cultura baiana." },
  { id: 4, nome: "Foz do Iguaçu", imagem: "/imagens/foz.svg", descricao: "As Cataratas e a natureza da tríplice fronteira." },
];
