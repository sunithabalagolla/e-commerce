import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';

const WISHLIST_ITEMS = [
  { id: 't1', name: 'Pikachu Keychain', price: 149, category: 'Keychains',  image_url: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=400&q=80' },
  { id: 't2', name: 'Dragon Figurine',  price: 799, category: 'Figurines',  image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { id: 't3', name: 'Glow Cube Print',  price: 279, category: '3D Prints',  image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80' },
  { id: 't4', name: 'Floral Wall Art',  price: 649, category: 'Home Decor', image_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80' },
];

export default function WishlistPage() {
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>Your Wishlist</h1>

        {WISHLIST_ITEMS.length === 0 ? (
          <div className="text-center py-20" style={{ color: 'var(--text-secondary)' }}>Your wishlist is empty.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WISHLIST_ITEMS.map(item => (
              <div key={item.id} className="flex gap-4 p-4 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
                <Link to={`/products/${item.id}`}>
                  <img src={item.image_url} alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover flex-shrink-0" />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs px-2 py-0.5 rounded-full mb-1 inline-block"
                      style={{ background: 'rgba(0,128,128,0.1)', color: '#008080' }}>{item.category}</span>
                    <Link to={`/products/${item.id}`}>
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{item.name}</p>
                    </Link>
                    <p className="text-base font-bold mt-1" style={{ color: '#F59E0B', fontFamily: 'JetBrains Mono, monospace' }}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => addToCart(item)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-white text-xs font-semibold"
                      style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>
                      <ShoppingCart size={13} /> Add to Cart
                    </button>
                    <button className="w-9 flex items-center justify-center rounded-lg"
                      style={{ border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444' }}>
                      <Heart size={14} className="fill-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
