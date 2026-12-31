export type Destino = {
  id: number;
  nome: string;
  imagem: string;
  descricao: string;
};

export const destinos: Destino[] = [
  { id: 1, nome: "Rio de Janeiro", imagem: "/destinos/rio.svg", descricao: "Praias, morros e o Cristo Redentor." },
  { id: 2, nome: "Gramado", imagem: "/destinos/gramado.svg", descricao: "Clima de serra, chocolate e arquitetura europeia." },
  { id: 3, nome: "Lençóis Maranhenses", imagem: "/destinos/lencois.svg", descricao: "Dunas brancas com lagoas de água da chuva." },
  { id: 4, nome: "Foz do Iguaçu", imagem: "/destinos/foz.svg", descricao: "Cataratas entre o Brasil e a Argentina." },
];
