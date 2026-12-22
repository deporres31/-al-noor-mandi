import { useMemo, useState } from 'react';
import { MENU_CATEGORIES } from '../data/menuData';
import { useCrossTabSync } from '../hooks/useCrossTabSync';
import { getMenuItems, MENU_STORAGE_KEY } from '../services/menuService';
import { useCart } from '../context/useCart';
import './MenuSection.css';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuItems, setMenuItems] = useState(() => getMenuItems());
  const { items, addItem, updateQuantity } = useCart();

  useCrossTabSync([MENU_STORAGE_KEY], () => {
    setMenuItems(getMenuItems());
  });

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  const getItemQuantity = (id) => {
    const found = items.find((cartItem) => cartItem.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Curated Arabian Fare</span>
          <h2 className="section-title">Our Signature Menu</h2>
          <p className="section-subtitle">
            From slow-smoked Yemeni Mandi platters to live-charcoal Alfaham and refreshing
            beverages—crafted fresh daily.
          </p>
          <div className="gold-divider" />
        </div>

        <div className="menu-controls">
          <div className="menu-search-wrap">
            <label htmlFor="menu-search" className="sr-only">
              Search menu dishes
            </label>
            <svg
              className="menu-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              id="menu-search"
              type="search"
              className="menu-search-input"
              placeholder="Search Chicken Mandi, Alfaham, Kunafa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="category-filters" role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`category-pill ${
                  selectedCategory === category ? 'category-pill--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu-empty">
            <p>No dishes matched “{searchQuery}”. Try clearing your search or switching categories.</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((dish) => {
              const qty = getItemQuantity(dish.id);
              return (
                <article key={dish.id} className="menu-card">
                  <div className="menu-card-media">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="menu-card-image"
                    />
                    {dish.badge && <span className="menu-card-badge">{dish.badge}</span>}
                  </div>

                  <div className="menu-card-body">
                    <div className="menu-card-meta">
                      <span className="menu-card-category">{dish.category}</span>
                      <span className="menu-card-spice">{dish.spiceLevel}</span>
                    </div>

                    <div className="menu-card-title-row">
                      <h3 className="menu-card-title">{dish.name}</h3>
                      <span className="menu-card-price">₹{dish.price}</span>
                    </div>

                    <p className="menu-card-desc">{dish.description}</p>

                    <div className="menu-card-footer">
                      <span className="menu-card-portion">{dish.portion}</span>

                      {dish.available === false ? (
                        <span className="menu-card-unavailable">Unavailable</span>
                      ) : qty === 0 ? (
                        <button
                          type="button"
                          className="btn-add-cart"
                          onClick={() => addItem(dish)}
                          aria-label={`Add ${dish.name} to cart`}
                        >
                          + Add to Cart
                        </button>
                      ) : (
                        <div className="qty-stepper" aria-label={`Quantity for ${dish.name}`}>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(dish.id, -1)}
                            aria-label={`Decrease quantity of ${dish.name}`}
                          >
                            −
                          </button>
                          <span className="qty-value">{qty}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(dish.id, 1)}
                            aria-label={`Increase quantity of ${dish.name}`}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
