import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { emitSyncEvent } from './notificationService';

export const MENU_STORAGE_KEY = 'al-noor-mandi-menu-v1';

export const AVAILABLE_DISH_IMAGES = [
  { label: 'Chicken Mandi', path: '/images/chicken-mandi.jpg' },
  { label: 'Beef Mandi', path: '/images/beef-mandi.jpg' },
  { label: 'Mutton Mandi', path: '/images/mutton-mandi.jpg' },
  { label: 'Arabian Alfaham', path: '/images/alfaham.jpg' },
  { label: 'Grilled Chicken', path: '/images/grilled-chicken.jpg' },
  { label: 'Starters & Beverages', path: '/images/starters-beverages.jpg' },
  { label: 'Royal Mandi Platter', path: '/images/hero-mandi.jpg' },
];

function normalizeMenuItem(item) {
  return {
    ...item,
    price: Number(item.price) || 0,
    available: item.available !== false,
    portion: item.portion || 'Standard',
    spiceLevel: item.spiceLevel || 'Medium',
    image: item.image || '/images/chicken-mandi.jpg',
  };
}

function writeMenuSafely(items) {
  try {
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
    emitSyncEvent(MENU_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns menu items from localStorage, seeded from MENU_ITEMS on first run.
 */
export function getMenuItems() {
  try {
    const raw = localStorage.getItem(MENU_STORAGE_KEY);
    if (!raw) {
      const seeded = MENU_ITEMS.map(normalizeMenuItem);
      writeMenuSafely(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = MENU_ITEMS.map(normalizeMenuItem);
      writeMenuSafely(seeded);
      return seeded;
    }
    return parsed.map(normalizeMenuItem);
  } catch {
    return MENU_ITEMS.map(normalizeMenuItem);
  }
}

export function addMenuItem(input) {
  const current = getMenuItems();
  const slug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const id = `${slug || 'dish'}-${Date.now().toString().slice(-4)}`;

  const newItem = normalizeMenuItem({
    id,
    name: input.name.trim(),
    category: MENU_CATEGORIES.includes(input.category) && input.category !== 'All'
      ? input.category
      : 'Chicken Mandi',
    price: Number(input.price),
    portion: input.portion?.trim() || 'Single Platter',
    spiceLevel: input.spiceLevel?.trim() || 'Medium',
    badge: input.badge?.trim() || null,
    description: input.description.trim(),
    image: input.image || '/images/chicken-mandi.jpg',
    available: input.available !== false,
  });

  const next = [newItem, ...current];
  writeMenuSafely(next);
  return next;
}

export function updateMenuItem(id, updates) {
  const current = getMenuItems();
  const next = current.map((item) =>
    item.id === id
      ? normalizeMenuItem({
          ...item,
          ...updates,
          name: updates.name !== undefined ? updates.name.trim() : item.name,
          description:
            updates.description !== undefined
              ? updates.description.trim()
              : item.description,
        })
      : item
  );
  writeMenuSafely(next);
  return next;
}

export function toggleMenuItemAvailability(id) {
  const current = getMenuItems();
  const next = current.map((item) =>
    item.id === id ? { ...item, available: !item.available } : item
  );
  writeMenuSafely(next);
  return next;
}

export function deleteMenuItem(id) {
  const current = getMenuItems();
  const next = current.filter((item) => item.id !== id);
  writeMenuSafely(next);
  return next;
}
