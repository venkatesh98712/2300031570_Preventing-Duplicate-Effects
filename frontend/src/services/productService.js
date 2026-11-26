import { apiFetch } from './api';

export const CATEGORIES = [
  { id: 'cat-veg', name: 'Vegetables', icon: '🥦', slug: 'vegetables' },
  { id: 'cat-fruit', name: 'Fruits', icon: '🍎', slug: 'fruits' },
  { id: 'cat-dairy', name: 'Dairy', icon: '🥛', slug: 'dairy' },
  { id: 'cat-bakery', name: 'Bakery', icon: '🍞', slug: 'bakery' },
  { id: 'cat-bev', name: 'Beverages', icon: '🥤', slug: 'beverages' },
  { id: 'cat-groc', name: 'Grocery', icon: '🍚', slug: 'grocery' },
  { id: 'cat-house', name: 'Household', icon: '🧹', slug: 'household' },
];

export const getProducts = async (categorySlug = null, searchQuery = '') => {
  let products = await apiFetch('/products');
  let filtered = [...products];
  if (categorySlug && categorySlug !== 'all') {
    const cat = CATEGORIES.find((c) => c.slug === categorySlug || c.id === categorySlug);
    if (cat) {
      filtered = filtered.filter((p) => p.categoryId === cat.id);
    }
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  return filtered;
};

export const getProductById = async (id) => {
  const products = await apiFetch('/products');
  const found = products.find((p) => p.id === id);
  if (!found) throw new Error('Product not found');
  return found;
};

export const deleteProduct = async (id) => {
  return await apiFetch(`/products/${id}`, { method: 'DELETE' });
};
