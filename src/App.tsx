import { useState } from 'react';
import { CategoryIcon } from './components/CategoryIcon';
import { IconModifier } from './components/IconModifier';
import { ProductBuilder } from './components/ProductBuilder';
import { sampleCategories, sampleProductPartGroups } from './data/sampleData';
import type { AssembledProduct, Category, CategoryIconConfig } from './types';
import './App.css';

type TabType = 'categories' | 'icon-modifier' | 'product-builder' | 'assembled-products';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('categories');
  const [categories, setCategories] = useState<Category[]>(sampleCategories);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(sampleCategories[0]?.id || '');
  const [assembledProducts, setAssembledProducts] = useState<AssembledProduct[]>([]);

  const handleIconConfigChange = (config: CategoryIconConfig) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === selectedCategoryId ? { ...cat, iconConfig: config } : cat
      )
    );
  };

  const handleProductAssembled = (product: AssembledProduct) => {
    setAssembledProducts((prev) => [...prev, product]);
    setActiveTab('assembled-products');
  };

  const selectedCategory = categories.find((cat) => cat.id === selectedCategoryId);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mini CRM</h1>
        <p>Icon Modifier & Product Assembly System</p>
      </header>

      <nav className="app-nav">
        <button
          className={`app-nav__btn ${activeTab === 'categories' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          Categories
        </button>
        <button
          className={`app-nav__btn ${activeTab === 'icon-modifier' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setActiveTab('icon-modifier')}
        >
          Icon Modifier
        </button>
        <button
          className={`app-nav__btn ${activeTab === 'product-builder' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setActiveTab('product-builder')}
        >
          Product Builder
        </button>
        <button
          className={`app-nav__btn ${activeTab === 'assembled-products' ? 'app-nav__btn--active' : ''}`}
          onClick={() => setActiveTab('assembled-products')}
        >
          My Products ({assembledProducts.length})
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'categories' && (
          <section className="section">
            <h2>Categories</h2>
            <p className="section__description">
              View all categories with their custom icons. Each category can have a unique icon configuration.
            </p>
            <div className="categories-grid">
              {categories.map((category) => (
                <div key={category.id} className="category-card">
                  <CategoryIcon config={category.iconConfig} />
                  <div className="category-card__info">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'icon-modifier' && (
          <section className="section">
            <h2>Icon Modifier</h2>
            <p className="section__description">
              Customize the icon, color, and size for each category.
            </p>
            
            <div className="category-selector">
              <label>Select Category to Modify:</label>
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedCategory && (
              <IconModifier
                initialConfig={selectedCategory.iconConfig}
                onChange={handleIconConfigChange}
                categoryName={selectedCategory.name}
              />
            )}
          </section>
        )}

        {activeTab === 'product-builder' && (
          <section className="section">
            <h2>Product Builder</h2>
            <p className="section__description">
              Assemble your own custom product by selecting parts from different categories.
            </p>
            <ProductBuilder
              partGroups={sampleProductPartGroups}
              onProductAssembled={handleProductAssembled}
            />
          </section>
        )}

        {activeTab === 'assembled-products' && (
          <section className="section">
            <h2>My Assembled Products</h2>
            <p className="section__description">
              View all the products you have assembled.
            </p>
            
            {assembledProducts.length === 0 ? (
              <div className="empty-state">
                <p>No products assembled yet.</p>
                <button
                  className="empty-state__btn"
                  onClick={() => setActiveTab('product-builder')}
                >
                  Build Your First Product
                </button>
              </div>
            ) : (
              <div className="assembled-products">
                {assembledProducts.map((product) => (
                  <div key={product.id} className="assembled-product-card">
                    <div className="assembled-product-card__header">
                      <h3>{product.name}</h3>
                      <span className="assembled-product-card__price">
                        ${product.totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="assembled-product-card__parts">
                      {product.selectedParts.map((part) => (
                        <div key={part.id} className="assembled-product-card__part">
                          <CategoryIcon config={part.iconConfig} />
                          <span>{part.name}</span>
                        </div>
                      ))}
                    </div>
                    <div className="assembled-product-card__date">
                      Created: {product.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
