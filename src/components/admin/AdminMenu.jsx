import { useState } from 'react';
import { MENU_CATEGORIES } from '../../data/menuData';
import { AVAILABLE_DISH_IMAGES } from '../../services/menuService';

const EDITABLE_CATEGORIES = MENU_CATEGORIES.filter((c) => c !== 'All');

const EMPTY_FORM = {
  name: '',
  category: EDITABLE_CATEGORIES[0],
  price: '',
  portion: 'Single Platter',
  spiceLevel: 'Medium',
  description: '',
  image: AVAILABLE_DISH_IMAGES[0].path,
  available: true,
};

export default function AdminMenu({
  menuItems,
  onAddItem,
  onUpdateItem,
  onToggleAvailability,
  onDeleteItem,
}) {
  const [formMode, setFormMode] = useState(null); // null | 'add' | item.id
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const openAddForm = () => {
    setFormMode('add');
    setFormData(EMPTY_FORM);
    setFormError('');
  };

  const openEditForm = (item) => {
    setFormMode(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      price: String(item.price),
      portion: item.portion || 'Single Platter',
      spiceLevel: item.spiceLevel || 'Medium',
      description: item.description,
      image: item.image || AVAILABLE_DISH_IMAGES[0].path,
      available: item.available !== false,
    });
    setFormError('');
  };

  const closeForm = () => {
    setFormMode(null);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedDesc = formData.description.trim();
    const numericPrice = Number(formData.price);

    if (!trimmedName || trimmedName.length < 2) {
      setFormError('Please enter a dish name (at least 2 characters).');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError('Please enter a valid price greater than 0.');
      return;
    }
    if (!trimmedDesc || trimmedDesc.length < 8) {
      setFormError('Please enter a dish description (at least 8 characters).');
      return;
    }

    if (formMode === 'add') {
      onAddItem(formData);
    } else if (formMode) {
      onUpdateItem(formMode, {
        ...formData,
        price: numericPrice,
      });
    }

    closeForm();
  };

  return (
    <div className="admin-panel">
      <div className="admin-card-header-row">
        <div>
          <h3 className="admin-card-title">Menu Catalog ({menuItems.length} items)</h3>
          <p className="admin-sub-note">
            Changes are saved locally in this browser and immediately reflected on the menu.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddForm}>
          + Add Menu Item
        </button>
      </div>

      {formMode && (
        <form className="admin-card admin-menu-form" onSubmit={handleSubmit} noValidate>
          <div className="admin-card-header-row">
            <h4 className="admin-card-title">
              {formMode === 'add' ? 'Add New Dish' : 'Edit Dish'}
            </h4>
            <button type="button" className="admin-small-btn" onClick={closeForm}>
              Cancel
            </button>
          </div>

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <div className="admin-form-grid">
            <div className="form-field">
              <label htmlFor="dish-name" className="form-label">
                Dish Name *
              </label>
              <input
                id="dish-name"
                type="text"
                className="admin-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Special Saffron Mandi"
              />
            </div>

            <div className="form-field">
              <label htmlFor="dish-category" className="form-label">
                Category *
              </label>
              <select
                id="dish-category"
                className="admin-input"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {EDITABLE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="dish-price" className="form-label">
                Price (INR) *
              </label>
              <input
                id="dish-price"
                type="number"
                min="1"
                className="admin-input"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., 380"
              />
            </div>

            <div className="form-field">
              <label htmlFor="dish-image" className="form-label">
                Dish Photograph
              </label>
              <select
                id="dish-image"
                className="admin-input"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              >
                {AVAILABLE_DISH_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="dish-desc" className="form-label">
              Description *
            </label>
            <textarea
              id="dish-desc"
              rows={2}
              className="admin-input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe ingredients, preparation, and accompaniments..."
            />
          </div>

          <label className="admin-checkbox-label">
            <input
              type="checkbox"
              checked={formData.available}
              onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
            />
            <span>Available for customer ordering</span>
          </label>

          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary">
              {formMode === 'add' ? 'Save New Dish' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      <div className="admin-menu-grid">
        {menuItems.map((item) => (
          <article
            key={item.id}
            className={`admin-card admin-menu-item ${
              item.available === false ? 'is-unavailable' : ''
            }`}
          >
            <img src={item.image} alt={item.name} className="admin-menu-thumb" />
            <div className="admin-menu-info">
              <div className="admin-menu-top">
                <span className="admin-menu-cat">{item.category}</span>
                <span className="admin-price">₹{item.price}</span>
              </div>
              <h4 className="admin-menu-name">{item.name}</h4>
              <p className="admin-menu-desc">{item.description}</p>

              <div className="admin-menu-actions">
                <button
                  type="button"
                  className={`admin-badge-btn ${
                    item.available !== false ? 'tone-success' : 'tone-muted'
                  }`}
                  onClick={() => onToggleAvailability(item.id)}
                >
                  {item.available !== false ? 'Available' : 'Unavailable'}
                </button>
                <button
                  type="button"
                  className="admin-small-btn"
                  onClick={() => openEditForm(item)}
                >
                  Edit
                </button>
                {confirmDeleteId === item.id ? (
                  <div className="admin-inline-confirm">
                    <button
                      type="button"
                      className="admin-small-btn admin-small-btn--danger"
                      onClick={() => {
                        onDeleteItem(item.id);
                        setConfirmDeleteId(null);
                      }}
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      className="admin-small-btn"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="admin-small-btn admin-small-btn--danger"
                    onClick={() => setConfirmDeleteId(item.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
