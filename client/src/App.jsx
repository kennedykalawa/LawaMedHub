import { useEffect, useState } from 'react';
import { apiRequest } from './shared/api-client.js';
import { Footer } from './shared/Footer.jsx';
import { Navbar } from './shared/Navbar.jsx';
import { readJsonStorage, writeJsonStorage } from './shared/storage.js';
import { trackEvent } from './shared/tracker.js';
import { WhatsappFloat } from './shared/WhatsappFloat.jsx';
import { AboutPage } from './features/about/AboutPage.jsx';
import { AdminDashboard } from './features/admin/AdminDashboard.jsx';
import { getAdminToken, getStoredAdmin } from './features/auth/auth-storage.js';
import { LoginPage } from './features/auth/LoginPage.jsx';
import { CartDrawer } from './features/cart/CartDrawer.jsx';
import { ContactPage } from './features/contact/ContactPage.jsx';
import { LandingPage } from './features/home/LandingPage.jsx';
import { OrderPage } from './features/order/OrderPage.jsx';
import { ProductModal } from './features/shop/ProductModal.jsx';
import { ShopPage } from './features/shop/ShopPage.jsx';
import { TrackOrderPage } from './features/track/TrackOrderPage.jsx';

const CART_KEY = 'lmh_cart_items';

export function App() {
  const [activePage, setActivePage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.has('track') || params.has('code') ? 'track' : 'home';
  });
  const [initialTrack, setInitialTrack] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('track') || params.get('code') || '';
    const token = params.get('token') || '';
    return code ? { orderNumber: code.toUpperCase(), token } : null;
  });
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => readJsonStorage(CART_KEY, []));
  const [promo, setPromo] = useState({ code: '', amount: 0 });
  const [adminToken, setAdminToken] = useState(() => getAdminToken());
  const [adminUser, setAdminUser] = useState(() => getStoredAdmin());

  const refreshCatalog = () => {
    apiRequest('/api/categories').then((res) => setCategories(res.categories || [])).catch(() => {});
    apiRequest('/api/products').then((res) => setProducts(res.products || [])).catch(() => {});
  };

  useEffect(() => {
    refreshCatalog();
  }, []);

  useEffect(() => {
    writeJsonStorage(CART_KEY, cartItems);
  }, [cartItems]);

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackEvent(page, 'page_view');
  };

  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <div style={{ flex: 1 }}>
        {activePage === 'home' && (
          <LandingPage
            categories={categories}
            products={products}
            onNavigate={navigate}
            onSelectCategory={(slug) => {
              setSelectedCategory(slug);
              navigate('shop');
            }}
            onInspectProduct={setInspectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            categories={categories}
            initialCategory={selectedCategory}
            onInspectProduct={setInspectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {activePage === 'about' && <AboutPage onShopClick={() => navigate('shop')} />}
        {activePage === 'contact' && <ContactPage />}

        {activePage === 'order' && (
          <OrderPage
            cartItems={cartItems}
            promo={promo}
            onClearCart={() => {
              setCartItems([]);
              setPromo({ code: '', amount: 0 });
            }}
            onNavigateToTrack={(orderNumber, token) => {
              setInitialTrack({ orderNumber, token });
              navigate('track');
            }}
            onGoShop={() => navigate('shop')}
          />
        )}

        {activePage === 'track' && <TrackOrderPage initialTrack={initialTrack} />}

        {activePage === 'admin' && (
          adminToken ? (
            <AdminDashboard
              admin={adminUser}
              token={adminToken}
              categories={categories}
              onLogout={() => {
                setAdminToken('');
                setAdminUser(null);
              }}
              onCatalogChanged={refreshCatalog}
            />
          ) : (
            <LoginPage
              onSuccess={(res) => {
                setAdminToken(res.token);
                setAdminUser(res.admin);
              }}
            />
          )
        )}

        {activePage === 'support' && (
          <main style={{ maxWidth: '760px', margin: '48px auto', padding: '0 20px', textAlign: 'center' }}>
            <div className="glass-surface" style={{ padding: '36px', borderRadius: 'var(--radius-lg)' }}>
              <h2 style={{ textTransform: 'capitalize', marginBottom: '8px' }}>{activePage} Workspace</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                This section connects next in the checkout, tracking, support, and admin modules.
              </p>
            </div>
          </main>
        )}
      </div>

      <Footer onNavigate={navigate} />
      <WhatsappFloat />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        promo={promo}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setCartItems((prev) => prev.filter((item) => item.id !== id))}
        onApplyPromo={setPromo}
        onCheckout={() => {
          setCartOpen(false);
          navigate('order');
        }}
      />
    </div>
  );
}
