import { getCollection } from 'astro:content';

/** Every product, in the order the site lists them. */
export async function getProducts() {
  const products = await getCollection('products');
  return products.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}
