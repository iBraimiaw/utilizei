export const categories = [
  { id: 'cozinha', name: 'Cozinha', icon: 'ChefHat' },
  { id: 'sala', name: 'Sala de Estar', icon: 'Sofa' },
  { id: 'quarto', name: 'Quarto', icon: 'Bed' },
  { id: 'banheiro', name: 'Banheiro', icon: 'Bath' },
  { id: 'decoracao', name: 'Decoração', icon: 'Lamp' },
];

export const products = [
  // Cozinha
  {
    id: 1,
    name: 'Liquidificador Philips Walita',
    category: 'cozinha',
    price: 189.90,
    originalPrice: 299.90,
    discount: 37,
    store: 'Amazon',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400',
    lowestPrice90Days: 189.90,
    medianPrice90Days: 249.90
  },
  {
    id: 2,
    name: 'Jogo de Panelas Tramontina',
    category: 'cozinha',
    price: 299.90,
    originalPrice: 599.90,
    discount: 50,
    store: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1584990347449-39dcaf1d8d46?w=400',
    lowestPrice90Days: 299.90,
    medianPrice90Days: 449.90
  },
  {
    id: 3,
    name: 'Microondas Electrolux 20L',
    category: 'cozinha',
    price: 449.90,
    originalPrice: 699.90,
    discount: 36,
    store: 'Magazine Luiza',
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400',
    lowestPrice90Days: 449.90,
    medianPrice90Days: 599.90
  },
  {
    id: 4,
    name: 'Air Fryer Mondial 4L',
    category: 'cozinha',
    price: 279.90,
    originalPrice: 499.90,
    discount: 44,
    store: 'Amazon',
    image: 'https://images.unsplash.com/photo-1632515935584-fc1e99fab19e?w=400',
    lowestPrice90Days: 279.90,
    medianPrice90Days: 399.90
  },
  // Sala
  {
    id: 5,
    name: 'Sofá 3 Lugares Tecido',
    category: 'sala',
    price: 1299.90,
    originalPrice: 2199.90,
    discount: 41,
    store: 'Mobly',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    lowestPrice90Days: 1299.90,
    medianPrice90Days: 1799.90
  },
  {
    id: 6,
    name: 'Rack para TV até 55"',
    category: 'sala',
    price: 399.90,
    originalPrice: 799.90,
    discount: 50,
    store: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=400',
    lowestPrice90Days: 399.90,
    medianPrice90Days: 599.90
  },
  {
    id: 7,
    name: 'Mesa de Centro Moderna',
    category: 'sala',
    price: 249.90,
    originalPrice: 499.90,
    discount: 50,
    store: 'Tok&Stok',
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400',
    lowestPrice90Days: 249.90,
    medianPrice90Days: 399.90
  },
  {
    id: 8,
    name: 'Poltrona Decorativa',
    category: 'sala',
    price: 599.90,
    originalPrice: 999.90,
    discount: 40,
    store: 'Mobly',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    lowestPrice90Days: 599.90,
    medianPrice90Days: 799.90
  },
  // Quarto
  {
    id: 9,
    name: 'Cama Box Casal Ortobom',
    category: 'quarto',
    price: 899.90,
    originalPrice: 1599.90,
    discount: 44,
    store: 'Magazine Luiza',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400',
    lowestPrice90Days: 899.90,
    medianPrice90Days: 1299.90
  },
  {
    id: 10,
    name: 'Guarda-Roupa 6 Portas',
    category: 'quarto',
    price: 799.90,
    originalPrice: 1499.90,
    discount: 47,
    store: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400',
    lowestPrice90Days: 799.90,
    medianPrice90Days: 1199.90
  },
  {
    id: 11,
    name: 'Criado Mudo Com Gavetas',
    category: 'quarto',
    price: 189.90,
    originalPrice: 399.90,
    discount: 53,
    store: 'Tok&Stok',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400',
    lowestPrice90Days: 189.90,
    medianPrice90Days: 299.90
  },
  {
    id: 12,
    name: 'Jogo de Lençol Casal',
    category: 'quarto',
    price: 129.90,
    originalPrice: 249.90,
    discount: 48,
    store: 'Amazon',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400',
    lowestPrice90Days: 129.90,
    medianPrice90Days: 189.90
  },
  // Banheiro
  {
    id: 13,
    name: 'Chuveiro Elétrico Lorenzetti',
    category: 'banheiro',
    price: 89.90,
    originalPrice: 149.90,
    discount: 40,
    store: 'Leroy Merlin',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400',
    lowestPrice90Days: 89.90,
    medianPrice90Days: 119.90
  },
  {
    id: 14,
    name: 'Kit Banheiro 5 Peças',
    category: 'banheiro',
    price: 79.90,
    originalPrice: 149.90,
    discount: 47,
    store: 'Mercado Livre',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400',
    lowestPrice90Days: 79.90,
    medianPrice90Days: 119.90
  },
  // Decoração
  {
    id: 15,
    name: 'Luminária LED de Mesa',
    category: 'decoracao',
    price: 89.90,
    originalPrice: 179.90,
    discount: 50,
    store: 'Amazon',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    lowestPrice90Days: 89.90,
    medianPrice90Days: 139.90
  },
  {
    id: 16,
    name: 'Quadro Decorativo Kit 3 Peças',
    category: 'decoracao',
    price: 149.90,
    originalPrice: 299.90,
    discount: 50,
    store: 'Mobly',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400',
    lowestPrice90Days: 149.90,
    medianPrice90Days: 229.90
  },
];

export const userCombos = [
  {
    id: 1,
    title: 'Cozinha Completa Moderna',
    description: 'Combo perfeito para quem está montando uma cozinha do zero. Inclui todos os eletrodomésticos essenciais com ótimo custo-benefício.',
    products: [1, 2, 3, 4],
    totalPrice: 1219.60,
    category: 'Cozinha',
    author: 'Maria Silva',
    createdAt: '2 meses atrás'
  },
  {
    id: 2,
    title: 'Sala de Estar Aconchegante',
    description: 'Transforme sua sala com este combo completo. Design moderno e confortável para receber amigos e família.',
    products: [5, 6, 7, 8],
    totalPrice: 2549.60,
    category: 'Sala',
    author: 'João Santos',
    createdAt: '3 meses atrás'
  },
  {
    id: 3,
    title: 'Quarto Casal Completo',
    description: 'Tudo que você precisa para montar um quarto de casal aconchegante e funcional.',
    products: [9, 10, 11, 12],
    totalPrice: 2019.60,
    category: 'Quarto',
    author: 'Ana Costa',
    createdAt: '1 mês atrás'
  },
];

export const stats = [
  { value: '15.2M', label: 'Produtos comparados' },
  { value: '8.5M', label: 'Combos criados' },
  { value: '250k', label: 'Combos compartilhados' },
  { value: '5.8k', label: 'Produtos disponíveis' },
];

export const howItWorksSteps = [
  {
    number: 1,
    title: 'Você monta seu combo',
    description: 'Faça do seu jeito: selecione os produtos que quiser para sua casa',
    icon: 'Home'
  },
  {
    number: 2,
    title: 'Nós calculamos o melhor preço',
    description: 'Comparamos preços em tempo real nas principais lojas do Brasil',
    icon: 'Search'
  },
  {
    number: 3,
    title: 'Escolha onde comprar',
    description: 'Veja onde comprar cada produto pelo menor preço',
    icon: 'ShoppingCart'
  },
  {
    number: 4,
    title: 'Compartilhe',
    description: 'Mostre para o mundo como você decorou sua casa!',
    icon: 'Share2'
  },
];