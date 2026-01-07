import type { Business, Product } from './types';

export const businesses: Business[] = [
  {
    id: 'b1',
    name: 'Shahdol General Store',
    description: 'Your one-stop shop for all daily needs and groceries.',
    imageId: 'business1',
  },
  {
    id: 'b2',
    name: 'Madhya Pradesh Handicrafts',
    description: 'Authentic and beautiful handicrafts from local artisans.',
    imageId: 'business2',
  },
  {
    id: 'b3',
    name: 'Rewa Fashion House',
    description: 'The latest trends in ethnic and modern wear.',
    imageId: 'business3',
  },
  {
    id: 'b4',
    name: 'Vindhya Electronics',
    description: 'All your electronic needs under one roof.',
    imageId: 'business4',
  },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Basmati Rice (1kg)',
    price: 120,
    description: 'Premium quality long-grain basmati rice.',
    imageId: 'product5',
    businessId: 'b1',
  },
  {
    id: 'p2',
    name: 'Mango Pickle (500g)',
    price: 80,
    description: 'Spicy and tangy homemade mango pickle.',
    imageId: 'product6',
    businessId: 'b1',
  },
  {
    id: 'p3',
    name: 'Terracotta Diya Set',
    price: 150,
    description: 'Set of 4 beautifully painted terracotta diyas.',
    imageId: 'product2',
    businessId: 'b2',
  },
  {
    id: 'p4',
    name: 'Handwoven Silk Scarf',
    price: 500,
    description: 'A vibrant and elegant handwoven silk scarf.',
    imageId: 'product7',
    businessId: 'b2',
  },
  {
    id: 'p5',
    name: 'Men\'s Cotton Kurta',
    price: 750,
    description: 'Comfortable and stylish cotton kurta for men.',
    imageId: 'product10',
    businessId: 'b3',
  },
  {
    id: 'p6',
    name: 'Women\'s Bandhani Saree',
    price: 1200,
    description: 'Traditional Bandhani saree in vibrant colors.',
    imageId: 'product3',
    businessId: 'b3',
  },
  {
    id: 'p7',
    name: 'Leather Wallet',
    price: 400,
    description: 'Durable and stylish genuine leather wallet.',
    imageId: 'product8',
    businessId: 'b2',
  },
  {
    id: 'p8',
    name: 'Garam Masala (100g)',
    price: 60,
    description: 'Aromatic blend of traditional Indian spices.',
    imageId: 'product9',
    businessId: 'b1',
  },
];
