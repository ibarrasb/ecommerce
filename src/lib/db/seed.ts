import { db } from './index';
import { products } from './schema';

const nikeProducts = [
  {
    name: 'Nike Air Max 90',
    description: 'The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.',
    price: '119.99',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-90-mens-shoes-6n7J06.png',
    category: 'Shoes',
    brand: 'Nike'
  },
  {
    name: 'Nike Dri-FIT T-Shirt',
    description: 'The Nike Dri-FIT T-Shirt delivers a soft feel, sweat-wicking performance and great range of motion to get you through your workout in total comfort.',
    price: '29.99',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/16a70d4a-8c44-4c2a-8b9e-9b7c8b8b8b8b/dri-fit-mens-fitness-t-shirt-HPdnw0.png',
    category: 'Apparel',
    brand: 'Nike'
  },
  {
    name: 'Nike Air Force 1',
    description: 'The radiance lives on in the Nike Air Force 1, the basketball original that puts a fresh spin on what you know best.',
    price: '109.99',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-mens-shoes-jBrhbr.png',
    category: 'Shoes',
    brand: 'Nike'
  },
  {
    name: 'Nike Sportswear Hoodie',
    description: 'The Nike Sportswear Hoodie is made with soft fleece fabric for warmth and comfort.',
    price: '59.99',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/3396ee3c-08cc-4ada-baa9-655f12e32c71/sportswear-club-fleece-pullover-hoodie-WWmMXX.png',
    category: 'Apparel',
    brand: 'Nike'
  },
  {
    name: 'Nike React Infinity Run',
    description: 'The Nike React Infinity Run Flyknit is designed to help reduce injury and keep you on the run.',
    price: '159.99',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/8439f823-86cf-4086-81d2-4f9ff9a66866/react-infinity-run-flyknit-3-mens-road-running-shoes-XhzpPH.png',
    category: 'Shoes',
    brand: 'Nike'
  }
];

export async function seedProducts() {
  try {
    console.log('Seeding products...');
    await db.insert(products).values(nikeProducts);
    console.log('Products seeded successfully!');
  } catch (error) {
    console.error('Error seeding products:', error);
  }
}