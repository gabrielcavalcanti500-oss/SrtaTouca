export type Category = "Temáticas";

export type Product = {
  id: string;
  name: string;
  tag: string;
  category: Category;
  description: string;
  meta: string[];
  tone: "sage" | "rose" | "lilac" | "sand";
  price: number | null;
  images?: string[];
};

export function formatPrice(price: number | null): string {
  if (price === null || !Number.isFinite(price)) return "Sob consulta";
  return `R$ ${price.toFixed(2).replace(".", ",")}`;
}

export const products: Product[] = [
  {
    id: "disney",
    name: "Touca Disney",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampas Disney para deixar o plantão mais alegre e cheio de encanto.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "rose",
    price: 27,
    images: ["/images/toucas/disney.jpg", "/images/toucas/disney-2.jpg"],
  },
  {
    id: "margarida",
    name: "Touca Margarida",
    tag: "Temática",
    category: "Temáticas",
    description: "Uma estampa divertida e delicada com a Margarida para acompanhar a sua rotina.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "rose",
    price: 27,
    images: ["/images/toucas/margarida.jpg", "/images/toucas/margarida-2.jpg"],
  },
  {
    id: "mc-queen",
    name: "Touca Mc Queen",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampa inspirada no clássico Carros para quem gosta de personagens marcantes.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sand",
    price: 27,
    images: ["/images/toucas/mc-queen.jpg"],
  },
  {
    id: "mickey",
    name: "Touca Mickey",
    tag: "Temática",
    category: "Temáticas",
    description: "O clássico Mickey em estampas que combinam com a alegria do seu dia a dia.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sage",
    price: 27,
    images: [
      "/images/toucas/mickey.jpg",
      "/images/toucas/mickey-2.jpg",
      "/images/toucas/mickey-3.jpg",
    ],
  },
  {
    id: "mickey-e-minnie",
    name: "Touca Mickey e Minnie",
    tag: "Temática",
    category: "Temáticas",
    description: "A dupla queridinha em uma estampa cheia de charme para o ambiente de trabalho.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "rose",
    price: 27,
    images: ["/images/toucas/mickey-e-minnie.jpg"],
  },
  {
    id: "minnie-e-margarida",
    name: "Touca Minnie e Margarida",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampa com Minnie e Margarida para um toque fofo e especial no plantão.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "rose",
    price: 27,
    images: ["/images/toucas/minnie-e-margarida.jpg"],
  },
  {
    id: "monstros-sa",
    name: "Touca Monstros SA",
    tag: "Temática",
    category: "Temáticas",
    description: "Personagens divertidos de Monstros SA para deixar a rotina mais leve.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "lilac",
    price: 27,
    images: ["/images/toucas/monstros-sa.jpg", "/images/toucas/monstros-sa-2.jpg"],
  },
  {
    id: "princesas",
    name: "Touca Princesas",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampas de princesas para quem gosta de um toque encantador no dia a dia.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "rose",
    price: 27,
    images: ["/images/toucas/princesas.jpg", "/images/toucas/princesas-2.jpg"],
  },
  {
    id: "snoopy",
    name: "Touca Snoopy",
    tag: "Temática",
    category: "Temáticas",
    description: "Uma estampa clássica e divertida com o Snoopy para acompanhar você no trabalho.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sand",
    price: 27,
    images: ["/images/toucas/snoopy.jpg"],
  },
  {
    id: "stuart-little",
    name: "Touca Stuart Little",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampa do Stuart Little para quem gosta de personagens fofos e cheios de energia.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sage",
    price: 27,
    images: ["/images/toucas/stuart-little.jpg"],
  },
  {
    id: "tico-e-teco",
    name: "Touca Tico e Teco",
    tag: "Temática",
    category: "Temáticas",
    description: "A dupla Tico e Teco em uma estampa divertida para o seu dia a dia.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sage",
    price: 27,
    images: ["/images/toucas/tico-e-teco.jpg"],
  },
  {
    id: "toy-story",
    name: "Touca Toy Story",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampa Toy Story para trazer nostalgia e diversão ao seu plantão.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "lilac",
    price: 27,
    images: ["/images/toucas/toy-story.jpg"],
  },
  {
    id: "ursinho-carinhoso",
    name: "Touca Ursinho Carinhoso",
    tag: "Temática",
    category: "Temáticas",
    description: "Estampa fofa de urso para aqueles dias que pedem um carinho extra.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sand",
    price: 27,
    images: ["/images/toucas/ursinho-carinhosos.jpg"],
  },
  {
    id: "ursinho-pooh",
    name: "Touca Ursinho Pooh",
    tag: "Temática",
    category: "Temáticas",
    description: "O Ursinho Pooh em uma estampa clássica e cheia de ternura.",
    meta: ["Estampa temática", "Fotos reais"],
    tone: "sand",
    price: 27,
    images: ["/images/toucas/ursinho-pooh.jpg"],
  },
];

export const categories: Category[] = ["Temáticas"];
