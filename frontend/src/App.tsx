import { useEffect, useMemo, useState } from 'react'\nimport type { FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, X } from 'lucide-react'
import { getProducts, placeOrder } from './api'
import type { CartLine, Product } from './types'

const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState<CartLine[]>(() => {
    try { return JSON.parse(localStorage.getItem('shopsphere-cart') || '[]') as CartLine[] } catch { return [] }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [orderForm, setOrderForm] = useState({ customerName: '', customerEmail: '', shippingAddress: '' })

  useEffect(() => {
    getProducts().then(setProducts).catch(e => setError(e.message)).finally(() => setLoading(false))
  }, [])
  useEffect(() => { localStorage.setItem('shopsphere-cart', JSON.stringify(cart)) }, [cart])

  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p => p.category)))], [products])
  const visibleProducts = useMemo(() => {
    let result = products.filter(p => p.active && (category === 'All' || p.category === category)
      && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'featured') result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured))
    return result
  }, [products, category, query, sort])

  const count = cart.reduce((sum, line) => sum + line.quantity, 0)
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

  function addToCart(product: Product) {
    setCart(current => {
      const found = current.find(line => line.product.id === product.id)
      return found
        ? current.map(line => line.product.id === product.id ? { ...line, quantity: Math.min(20, line.quantity + 1) } : line)
        : [...current, { product, quantity: 1 }]
    })
    setNotice(`${product.name} added to your bag`)
    window.setTimeout(() => setNotice(''), 2600)
  }
  function changeQuantity(id: number, amount: number) {
    setCart(current => current.map(line => line.product.id === id
      ? { ...line, quantity: line.quantity + amount } : line).filter(line => line.quantity > 0))
  }

  async function submitOrder(event: FormEvent) {
    event.preventDefault()
    if (!cart.length) return
    setBusy(true)
    try {
      const result = await placeOrder({
        ...orderForm,
        items: cart.map(line => ({ productId: line.product.id, quantity: line.quantity }))
      })
      setCart([])
      setCheckoutOpen(false)
      setCartOpen(false)
      setNotice(`Order #${result.orderId} placed — confirmation email requested.`)
      setOrderForm({ customerName: '', customerEmail: '', shippingAddress: '' })
    } catch (e) {
      setNotice(e instanceof Error ? e.message : 'Order failed. Please try again.')
    } finally { setBusy(false); window.setTimeout(() => setNotice(''), 5000) }
  }

  return (
    <div className="site-shell">
      <div className="announcement">A little something lovely — complimentary shipping on orders over $100</div>
      <header className="header">
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <a className="wordmark" href="#" aria-label="ShopSphere home">shop<span>sphere</span><i>.</i></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop all</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#newsletter" onClick={() => setMenuOpen(false)}>The edit</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" aria-label="Focus search" onClick={() => document.getElementById('search-input')?.focus()}><Search/></button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</div>
            <h1>Good things.<br/><em>Better days.</em></h1>
            <p>Thoughtful finds for the way you live, work, wander and unwind. Meet the little upgrades that make every day feel a bit more yours.</p>
            <a className="primary-button" href="#shop">Explore the collection <ArrowUpRight size={17}/></a>
            <div className="hero-note"><span className="avatar-stack"><i>✦</i><i>♡</i><i>✳</i></span><span>Loved by people who love the little things.</span></div>
          </div>
          <div className="hero-art">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1500" alt="Warm, curated lifestyle boutique interior"/>
            <div className="hero-sticker"><span>CURATED<br/>WITH CARE</span><b>✳</b></div>
            <div className="hero-caption">THE ART OF EVERYDAY LIVING <span>— VOL. 01</span></div>
          </div>
          <div className="hero-index">01 <span>/</span> 03</div>
        </section>

        <section className="trust-strip">
          <div><span>✳</span> Thoughtfully selected</div><div><span>↗</span> Easy, everyday style</div><div><span>♡</span> Made for real life</div><div><span>✦</span> A little joy in every order</div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><div className="eyebrow">A GOOD PLACE TO START</div><h2>Find your <em>favourite.</em></h2></div>
            <p>Useful things, beautiful details, and pieces you'll reach for again and again.</p>
          </div>
          <div className="shop-toolbar">
            <div className="category-tabs">
              {categories.map(c => <button key={c} className={category === c ? 'category active' : 'category'} onClick={() => setCategory(c)}>{c}</button>)}
            </div>
            <div className="filter-tools">
              <label className="search-box"><Search size={16}/><input id="search-input" value={query} onChange={e => setQuery(e.target.value)} placeholder="Find something..." /></label>
              <label className="sort-select"><span>Sort</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></label>
            </div>
          </div>
          {loading && <div className="state-message">Gathering the good things…</div>}
          {error && <div className="state-message error">{error}. Start the backend and refresh.</div>}
          {!loading && !error && visibleProducts.length === 0 && <div className="state-message">No products found. Try another search.</div>}
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.imageUrl} alt={product.name} loading="lazy"/>
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <button className="quick-add" onClick={() => addToCart(product)}><Plus size={16}/> Quick add</button>
                  <button className="heart-button" aria-label={`Save ${product.name}`} onClick={() => setNotice('Wishlist is coming in a future release.')}><Heart size={17}/></button>
                </div>
                <div className="product-meta"><span>{product.category}</span><span>0{index + 1}</span></div>
                <div className="product-title-row"><h3>{product.name}</h3><b>{money(product.price)}</b></div>
                <p className="product-description">{product.description}</p>
              </article>
            ))}
          </div>
          <div className="collection-foot"><span>GOOD FINDS, NO FUSS.</span><span>{visibleProducts.length} pieces to explore</span></div>
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200" alt="Beautifully curated independent shop"/></div>
          <div className="story-copy"><div className="eyebrow">A MORE THOUGHTFUL KIND OF SHOPPING</div><h2>Less scrolling.<br/><em>More loving</em><br/>what you find.</h2><p>We believe the best things aren't always the loudest. They're the well-made everyday essentials, the unexpected details, and the pieces that just feel right.</p><a href="#shop" className="text-link">A little more to love <ArrowRight size={16}/></a></div>
        </section>

        <section className="newsletter" id="newsletter">
          <div className="eyebrow">A NOTE FROM US</div><h2>Good things, <em>occasionally.</em></h2><p>New finds, thoughtful edits and little moments of inspiration. No noise, promise.</p>
          <form onSubmit={e => { e.preventDefault(); setNotice('Thanks for your interest! Newsletter signup will be connected in a future release.'); }}>
            <input type="email" placeholder="Your email address" aria-label="Your email address" required/><button type="submit">Count me in <ArrowUpRight size={16}/></button>
          </form>
        </section>
      </main>

      <footer className="footer"><a className="wordmark" href="#">shop<span>sphere</span><i>.</i></a><span>Thoughtful finds for everyday living.</span><span>© {new Date().getFullYear()} ShopSphere</span></footer>

      {notice && <div className="toast" role="status"><Check size={17}/>{notice}<button aria-label="Dismiss" onClick={() => setNotice('')}><X size={15}/></button></div>}

      {cartOpen && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setCartOpen(false) }}>
        <aside className="drawer">
          <div className="drawer-head"><div><div className="eyebrow">YOUR LITTLE FINDS</div><h2>Your bag <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
          {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={35}/><h3>It's looking a little empty.</h3><p>There's something lovely waiting for you.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Explore the shop <ArrowRight size={16}/></button></div> :
            <><div className="cart-lines">{cart.map(line => <div className="cart-line" key={line.product.id}><img src={line.product.imageUrl} alt=""/><div className="cart-line-info"><h3>{line.product.name}</h3><span>{money(line.product.price)}</span><div className="quantity"><button onClick={() => changeQuantity(line.product.id, -1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{line.quantity}</span><button onClick={() => changeQuantity(line.product.id, 1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><b>{money(line.product.price * line.quantity)}</b></div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><small>Shipping and taxes are calculated at checkout.</small><button className="primary-button full" onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}>Continue to checkout <ArrowRight size={17}/></button></div></>}
        </aside>
      </div>}

      {checkoutOpen && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setCheckoutOpen(false) }}>
        <section className="checkout-modal">
          <div className="drawer-head"><div><div className="eyebrow">ALMOST YOURS</div><h2>Checkout</h2></div><button className="icon-button" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X/></button></div>
          <div className="checkout-total"><span>Order subtotal</span><b>{money(total)}</b></div>
          <p className="demo-note">Demo checkout: no payment is collected. Payment gateway integration comes next.</p>
          <form className="checkout-form" onSubmit={submitOrder}>
            <label>Full name<input required maxLength={120} value={orderForm.customerName} onChange={e => setOrderForm({...orderForm, customerName:e.target.value})} placeholder="Your name"/></label>
            <label>Email address<input required type="email" maxLength={180} value={orderForm.customerEmail} onChange={e => setOrderForm({...orderForm, customerEmail:e.target.value})} placeholder="you@example.com"/></label>
            <label>Shipping address<textarea required maxLength={500} value={orderForm.shippingAddress} onChange={e => setOrderForm({...orderForm, shippingAddress:e.target.value})} placeholder="Street, city, postal code, country"/></label>
            <button className="primary-button full" disabled={busy}>{busy ? 'Placing your order…' : 'Place demo order'} <ArrowRight size={17}/></button>
          </form>
          <p className="secure-note">Your details are sent securely when the site is deployed over HTTPS.</p>
        </section>
      </div>}
    </div>
  )
}
