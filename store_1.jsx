import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search, Heart, ShoppingBag, User, Menu, X, Star, ChevronDown,
  ChevronLeft, ChevronRight, Plus, Minus, Truck, ShieldCheck,
  Headphones, BadgeCheck, Trash2, SlidersHorizontal, LayoutGrid,
  List, Eye, ArrowLeft, Check, Mail
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ink        #14110F  (near-black, warm)                              */
/* paper      #F7F3EC  (warm ivory)                                    */
/* sand       #EDE6D8  (soft surface)                                  */
/* stone      #8A8073  (muted text)                                    */
/* gold       #B6863C  (antique gold accent)                           */
/* teal       #1E3A3A  (deep persian teal accent)                      */
/* ------------------------------------------------------------------ */

const toFa = (n) => Number(n).toLocaleString("fa-IR");
const rial = (n) => `${toFa(n)} ریال`;

/* ------------------------------------------------------------------ */
/* Product photography — verified real Unsplash photo IDs              */
/* (confirmed by fetching Unsplash's own search pages, not guessed)    */
/* ------------------------------------------------------------------ */

const uns = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const IMG = {
  hero: uns("1633821879282-0c4e91f96232", 1600),      // woman in trench coat
  heroAlt: uns("1521572163474-6864f9cf17ab", 900),     // man in white crew-neck tee
  tshirt1: uns("1581655353564-df123a1eb820"),          // white crew neck t-shirt
  tshirt2: uns("1576566588028-4147f3842f27"),          // printed crew-neck t-shirt
  hoodie1: uns("1556821840-3a63f95609a7"),              // grey pullover hoodie
  hoodie2: uns("1620799140188-3b2a02fd9a77"),           // white hoodie
  pants1: uns("1541099649105-f69ad21f3246"),            // blue jeans
  pants2: uns("1602293589930-45aad59ba3ab"),            // denim jeans on hanger
  manto1: uns("1539533113208-f6df8cc8b543"),            // single-breasted coat
  manto2: uns("1514813836041-518668f092b1"),            // brown coat
  coat1: uns("1592343516109-362f7bd871aa"),             // black suit jacket
  coat2: uns("1591047139829-d91aecb6caea"),             // bomber jacket on hanger
  shoe1: uns("1560769629-975ec94e6a86"),                // white/orange athletic shoes
  shoe2: uns("1543508282-6319a3e2621f"),                // black leather sneaker
  acc1: uns("1598532163257-ae3c6b2524b6"),              // brown leather handbag
  acc2: uns("1473188588951-666fce8e7c68"),              // leather satchel bag
  cat_tshirt: uns("1581655353564-df123a1eb820", 600),
  cat_hoodie: uns("1556821840-3a63f95609a7", 600),
  cat_pants: uns("1541099649105-f69ad21f3246", 600),
  cat_manto: uns("1539533113208-f6df8cc8b543", 600),
  cat_coat: uns("1592343516109-362f7bd871aa", 600),
  cat_shoe: uns("1560769629-975ec94e6a86", 600),
  cat_acc: uns("1598532163257-ae3c6b2524b6", 600),
  promo: uns("1619473918387-2710c35e3bf2", 1600),        // woman in white coat on stairs
};

/* Reviewer avatars stay as generated initials (not real strangers'
   photos, since these are illustrative sample reviews). */
const BG_VARIANTS = ["#14110F", "#1E3A3A", "#241C12", "#171310"];
function avatarImg(initial, variant = 0) {
  const bg = BG_VARIANTS[variant % BG_VARIANTS.length];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'>
    <circle cx='100' cy='100' r='100' fill='${bg}'/>
    <text x='50%' y='54%' font-family='Tahoma, Arial, sans-serif' font-size='72' font-weight='700' fill='#B6863C' text-anchor='middle' dominant-baseline='middle'>${initial}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
IMG.rev1 = avatarImg("س", 0);
IMG.rev2 = avatarImg("ا", 1);
IMG.rev3 = avatarImg("ن", 2);

const CATEGORIES = [
  { id: "tshirt", name: "تیشرت", img: IMG.cat_tshirt },
  { id: "hoodie", name: "هودی", img: IMG.cat_hoodie },
  { id: "pants", name: "شلوار", img: IMG.cat_pants },
  { id: "manto", name: "مانتو", img: IMG.cat_manto },
  { id: "coat", name: "کت", img: IMG.cat_coat },
  { id: "shoe", name: "کفش", img: IMG.cat_shoe },
  { id: "acc", name: "اکسسوری", img: IMG.cat_acc },
];

const COLORS = [
  { id: "black", name: "مشکی", hex: "#14110F" },
  { id: "white", name: "سفید", hex: "#F7F3EC" },
  { id: "camel", name: "شتری", hex: "#C4A276" },
  { id: "navy", name: "سرمه‌ای", hex: "#1E3A3A" },
  { id: "gold", name: "طلایی", hex: "#B6863C" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function makeProduct(p) {
  const off = p.discount ? Math.round(p.price * (1 - p.discount / 100)) : p.price;
  return { ...p, finalPrice: off };
}

const PRODUCTS = [
  makeProduct({ id: 1, cat: "tshirt", name: "تیشرت بیسیک پنبه‌ای", desc: "تیشرت نخی سبک با برش راحت، مناسب استفاده روزمره.", price: 890000, discount: 20, rating: 4.6, reviews: 128, img: IMG.tshirt1, img2: IMG.tshirt2, colors: ["black", "white", "navy"], sizes: SIZES, stock: 34, isNew: false, featured: true }),
  makeProduct({ id: 2, cat: "tshirt", name: "تیشرت اورسایز طرح‌دار", desc: "برش اورسایز با چاپ مینیمال، پارچه ترک درجه یک.", price: 990000, discount: 0, rating: 4.4, reviews: 76, img: IMG.tshirt2, img2: IMG.tshirt1, colors: ["black", "camel"], sizes: SIZES, stock: 18, isNew: true, featured: false }),
  makeProduct({ id: 3, cat: "hoodie", name: "هودی کلاسیک وارداتی", desc: "هودی گرم با پارچه فرنچ‌تری داخل خوابدار.", price: 1890000, discount: 15, rating: 4.8, reviews: 204, img: IMG.hoodie1, img2: IMG.hoodie2, colors: ["black", "navy", "camel"], sizes: SIZES, stock: 22, isNew: false, featured: true }),
  makeProduct({ id: 4, cat: "hoodie", name: "هودی زیپ‌دار پریمیوم", desc: "هودی زیپ‌خور با یقه ریب و جیب کانگورویی.", price: 2190000, discount: 0, rating: 4.7, reviews: 51, img: IMG.hoodie2, img2: IMG.hoodie1, colors: ["black", "white"], sizes: SIZES, stock: 9, isNew: true, featured: false }),
  makeProduct({ id: 5, cat: "pants", name: "شلوار جین اسلیم‌فیت", desc: "جین کشسان با فرم بدن‌نما و دوخت مقاوم.", price: 1450000, discount: 10, rating: 4.5, reviews: 92, img: IMG.pants1, img2: IMG.pants2, colors: ["navy", "black"], sizes: ["30", "32", "34", "36", "38"], stock: 27, isNew: false, featured: true }),
  makeProduct({ id: 6, cat: "pants", name: "شلوار کتان راسته", desc: "شلوار کتان تابستانه با پارچه سبک و تنفس‌پذیر.", price: 1250000, discount: 0, rating: 4.3, reviews: 40, img: IMG.pants2, img2: IMG.pants1, colors: ["camel", "white"], sizes: ["30", "32", "34", "36"], stock: 15, isNew: true, featured: false }),
  makeProduct({ id: 7, cat: "manto", name: "مانتو کرپ اسپرت", desc: "مانتو کرپ سبک با برش A و آستین راحت.", price: 2650000, discount: 25, rating: 4.9, reviews: 167, img: IMG.manto1, img2: IMG.manto2, colors: ["black", "camel"], sizes: SIZES, stock: 12, isNew: false, featured: true }),
  makeProduct({ id: 8, cat: "manto", name: "مانتو لینن تابستانه", desc: "مانتو کتان با پارچه خنک، مناسب فصل گرم.", price: 2390000, discount: 0, rating: 4.6, reviews: 58, img: IMG.manto2, img2: IMG.manto1, colors: ["white", "camel"], sizes: SIZES, stock: 20, isNew: true, featured: false }),
  makeProduct({ id: 9, cat: "coat", name: "کت پشمی دوردوزی", desc: "کت رسمی پشمی با آستر کامل و دوخت خیاطی.", price: 4290000, discount: 20, rating: 4.9, reviews: 88, img: IMG.coat1, img2: IMG.coat2, colors: ["black", "navy"], sizes: SIZES, stock: 8, isNew: false, featured: true }),
  makeProduct({ id: 10, cat: "coat", name: "کت اورکت بلند", desc: "اورکت بلند اسپرت-شیک، مناسب پاییز و زمستان.", price: 3990000, discount: 0, rating: 4.7, reviews: 34, img: IMG.coat2, img2: IMG.coat1, colors: ["camel", "black"], sizes: SIZES, stock: 11, isNew: true, featured: false }),
  makeProduct({ id: 11, cat: "shoe", name: "کفش اسنیکر روزمره", desc: "اسنیکر سبک با کفی طبی و زیره ضدلغزش.", price: 2190000, discount: 12, rating: 4.5, reviews: 143, img: IMG.shoe1, img2: IMG.shoe2, colors: ["white", "black"], sizes: ["38", "39", "40", "41", "42", "43", "44"], stock: 30, isNew: false, featured: true }),
  makeProduct({ id: 12, cat: "shoe", name: "کفش چرم کلاسیک", desc: "کفش چرم طبیعی مناسب موقعیت‌های رسمی.", price: 3150000, discount: 0, rating: 4.8, reviews: 61, img: IMG.shoe2, img2: IMG.shoe1, colors: ["black", "camel"], sizes: ["40", "41", "42", "43", "44"], stock: 14, isNew: true, featured: false }),
  makeProduct({ id: 13, cat: "acc", name: "کیف دستی چرم", desc: "کیف چرم طبیعی با طراحی مینیمال و بند قابل تنظیم.", price: 1890000, discount: 18, rating: 4.7, reviews: 72, img: IMG.acc2, img2: IMG.acc1, colors: ["black", "camel", "gold"], sizes: ["یک‌سایز"], stock: 16, isNew: false, featured: true }),
  makeProduct({ id: 14, cat: "acc", name: "کمربند چرم دست‌دوز", desc: "کمربند چرم طبیعی با سگک برنجی.", price: 690000, discount: 0, rating: 4.4, reviews: 29, img: IMG.acc1, img2: IMG.acc2, colors: ["black", "camel"], sizes: ["یک‌سایز"], stock: 25, isNew: true, featured: false }),
];

const REVIEWS = [
  { name: "سارا احمدی", city: "تهران", rating: 5, img: IMG.rev1, text: "کیفیت پارچه واقعاً فوق‌العاده بود و دقیقاً همون چیزی بود که توی عکس دیدم. ارسال هم خیلی سریع انجام شد." },
  { name: "امیرحسین رضایی", city: "اصفهان", rating: 5, img: IMG.rev2, text: "برای اولین بار بود از این فروشگاه خرید می‌کردم، از دوخت و سایزبندی کاملاً راضی بودم و حتماً باز هم خرید می‌کنم." },
  { name: "نیلوفر کریمی", city: "شیراز", rating: 4, img: IMG.rev3, text: "طراحی‌ها مدرن و شیک هستن و پشتیبانی هم در تمام مراحل همراهم بود. فقط کاش تنوع رنگ بیشتر بود." },
];

/* ------------------------------------------------------------------ */
/* Small primitives                                                    */
/* ------------------------------------------------------------------ */

function Price({ price, discount }) {
  const final = discount ? Math.round(price * (1 - discount / 100)) : price;
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="font-bold text-[15px]" style={{ color: "var(--ink)" }}>{rial(final)}</span>
      {discount > 0 && (
        <>
          <span className="text-xs line-through" style={{ color: "var(--stone)" }}>{rial(price)}</span>
          <span className="text-[11px] px-1.5 py-0.5 rounded-sm font-bold" style={{ background: "var(--gold)", color: "var(--ink)" }}>
            ٪{toFa(discount)}-
          </span>
        </>
      )}
    </div>
  );
}

function Stars({ rating, size = 13 }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" dir="ltr">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} fill={i <= full ? "var(--gold)" : "none"} stroke={i <= full ? "var(--gold)" : "var(--stone)"} strokeWidth={1.5} />
      ))}
    </div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 justify-center mb-3">
      <span className="h-px w-8" style={{ background: "var(--gold)" }} />
      <span className="text-xs tracking-[0.25em] font-semibold" style={{ color: "var(--gold)" }}>{children}</span>
      <span className="h-px w-8" style={{ background: "var(--gold)" }} />
    </div>
  );
}

/* Geometric Persian-inspired divider — the signature motif */
function MotifDivider({ inverted = false }) {
  const stroke = inverted ? "var(--paper)" : "var(--gold)";
  return (
    <div className="w-full flex justify-center py-1 select-none" aria-hidden="true">
      <svg width="220" height="14" viewBox="0 0 220 14" style={{ opacity: 0.55 }}>
        {Array.from({ length: 11 }).map((_, i) => (
          <path
            key={i}
            d={`M${i * 20 + 4} 12 L${i * 20 + 10} 2 L${i * 20 + 16} 12`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.3"
          />
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Product card                                                        */
/* ------------------------------------------------------------------ */

function ProductCard({ product, onOpen, onAddCart, onToggleWish, isWished, onQuickView }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="group relative rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "var(--paper)", border: "1px solid rgba(20,17,15,0.07)" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden cursor-pointer" onClick={() => onOpen(product)}>
        <img
          src={hover ? product.img2 : product.img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
          style={{ transform: hover ? "scale(1.05)" : "scale(1)" }}
        />
        {product.isNew && (
          <span className="absolute top-3 right-3 text-[11px] font-bold px-2 py-1 rounded-full" style={{ background: "var(--ink)", color: "var(--paper)" }}>جدید</span>
        )}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 text-[11px] font-bold px-2 py-1 rounded-full" style={{ background: "var(--gold)", color: "var(--ink)" }}>٪{toFa(product.discount)}</span>
        )}
        <div
          className="absolute inset-x-0 bottom-0 flex justify-center gap-2 pb-3 transition-all duration-300"
          style={{ opacity: hover ? 1 : 0, transform: hover ? "translateY(0)" : "translateY(8px)" }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "var(--paper)", color: "var(--ink)" }}
            aria-label="مشاهده سریع"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleWish(product); }}
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md"
            style={{ background: isWished ? "var(--gold)" : "var(--paper)", color: "var(--ink)" }}
            aria-label="افزودن به علاقه‌مندی"
          >
            <Heart size={16} fill={isWished ? "var(--ink)" : "none"} />
          </button>
        </div>
      </div>
      <div className="p-3.5 flex flex-col gap-1.5 flex-1">
        <span className="text-[11px]" style={{ color: "var(--stone)" }}>{CATEGORIES.find((c) => c.id === product.cat)?.name}</span>
        <h3 className="text-sm font-semibold leading-snug cursor-pointer" style={{ color: "var(--ink)" }} onClick={() => onOpen(product)}>{product.name}</h3>
        <div className="flex items-center gap-1.5">
          <Stars rating={product.rating} />
          <span className="text-[11px]" style={{ color: "var(--stone)" }}>({toFa(product.reviews)})</span>
        </div>
        <div className="mt-1"><Price price={product.price} discount={product.discount} /></div>
        <button
          onClick={() => onAddCart(product)}
          className="mt-2 w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          style={{ background: "var(--ink)", color: "var(--paper)" }}
        >
          <ShoppingBag size={14} /> افزودن به سبد
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

function Header({ page, setPage, cartCount, wishCount, onCartClick, search, setSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "home", label: "صفحه اصلی" },
    { id: "shop", label: "فروشگاه" },
    { id: "categories", label: "دسته‌بندی‌ها" },
    { id: "about", label: "درباره ما" },
    { id: "contact", label: "تماس با ما" },
  ];

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(247,243,236,0.92)" : "var(--paper)",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(20,17,15,0.1)" : "transparent"}`,
        boxShadow: scrolled ? "0 4px 20px rgba(20,17,15,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => setMenuOpen(true)} className="lg:hidden p-2 -mr-2" aria-label="منو">
            <Menu size={22} />
          </button>

          <button onClick={() => setPage("home")} className="flex items-baseline gap-1 shrink-0">
            <span className="text-xl font-extrabold tracking-tight" style={{ color: "var(--ink)" }}>پرنیان</span>
            <span className="text-[10px] tracking-[0.3em]" style={{ color: "var(--gold)" }}>PARNIAN</span>
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => setPage(n.id === "categories" ? "shop" : n.id)}
                className="text-[13px] font-medium relative py-1 transition-colors"
                style={{ color: page === n.id ? "var(--ink)" : "var(--stone)" }}
              >
                {n.label}
                {page === n.id && <span className="absolute -bottom-0.5 right-0 left-0 h-[2px] rounded-full" style={{ background: "var(--gold)" }} />}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => setSearchOpen((s) => !s)} className="p-2 rounded-full hover:bg-black/5" aria-label="جستجو">
              <Search size={19} />
            </button>
            <button className="p-2 rounded-full hover:bg-black/5 hidden sm:flex" aria-label="حساب کاربری">
              <User size={19} />
            </button>
            <button onClick={() => setPage("wishlist")} className="p-2 rounded-full hover:bg-black/5 relative" aria-label="علاقه‌مندی‌ها">
              <Heart size={19} />
              {wishCount > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-4 h-4 text-[9px] rounded-full flex items-center justify-center font-bold" style={{ background: "var(--gold)", color: "var(--ink)" }}>{toFa(wishCount)}</span>
              )}
            </button>
            <button onClick={onCartClick} className="p-2 rounded-full hover:bg-black/5 relative" aria-label="سبد خرید">
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -left-0.5 w-4 h-4 text-[9px] rounded-full flex items-center justify-center font-bold" style={{ background: "var(--gold)", color: "var(--ink)" }}>{toFa(cartCount)}</span>
              )}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="pb-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "var(--sand)" }}>
              <Search size={16} style={{ color: "var(--stone)" }} />
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی محصول..."
                className="bg-transparent outline-none text-sm flex-1"
                onKeyDown={(e) => { if (e.key === "Enter") { setPage("shop"); setSearchOpen(false); } }}
              />
            </div>
          </div>
        )}
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute top-0 right-0 h-full w-72 p-5 flex flex-col gap-1" style={{ background: "var(--paper)" }}>
            <div className="flex justify-between items-center mb-6">
              <span className="font-extrabold text-lg">پرنیان</span>
              <button onClick={() => setMenuOpen(false)}><X size={20} /></button>
            </div>
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => { setPage(n.id === "categories" ? "shop" : n.id); setMenuOpen(false); }}
                className="text-right py-3 text-sm font-medium border-b"
                style={{ borderColor: "rgba(20,17,15,0.06)", color: "var(--ink)" }}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

function Hero({ setPage }) {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--ink)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-center min-h-[560px] py-14">
        <div className="order-2 lg:order-1 relative z-10">
          <p className="text-xs tracking-[0.3em] font-semibold mb-5" style={{ color: "var(--gold)" }}>کالکشن پاییز و زمستان ۱۴۰۵</p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.25] mb-5" style={{ color: "var(--paper)" }}>
            استایل خاص<br />خودت را بساز
          </h1>
          <p className="text-sm sm:text-base leading-8 mb-8 max-w-md" style={{ color: "rgba(247,243,236,0.65)" }}>
            پوشاکی برای آن‌هایی که سادگی را با ظرافت می‌پسندند؛ طراحی‌شده در ایران، دوخته‌شده برای زندگی روزمره.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <button onClick={() => setPage("shop")} className="px-7 py-3.5 rounded-full text-sm font-bold flex items-center gap-2" style={{ background: "var(--gold)", color: "var(--ink)" }}>
              خرید کن <ArrowLeft size={15} />
            </button>
            <button onClick={() => setPage("shop")} className="px-7 py-3.5 rounded-full text-sm font-bold border" style={{ borderColor: "rgba(247,243,236,0.3)", color: "var(--paper)" }}>
              مشاهده کالکشن
            </button>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative h-[340px] sm:h-[440px] lg:h-[500px]">
          <img src={IMG.hero} alt="کالکشن جدید پرنیان" className="absolute inset-0 w-full h-full object-cover rounded-3xl" />
          <div className="absolute -bottom-5 -right-5 w-40 h-40 rounded-2xl overflow-hidden hidden sm:block shadow-2xl border-4" style={{ borderColor: "var(--ink)" }}>
            <img src={IMG.heroAlt} alt="جزئیات پوشاک" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Category grid                                                       */
/* ------------------------------------------------------------------ */

function CategoryGrid({ onSelect }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <SectionEyebrow>دسته‌بندی محصولات</SectionEyebrow>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-10" style={{ color: "var(--ink)" }}>هر استایلی که دوست داری</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((c) => {
          const count = PRODUCTS.filter((p) => p.cat === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] text-right"
            >
              <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(20,17,15,0.85), rgba(20,17,15,0.05))" }} />
              <div className="absolute bottom-0 right-0 left-0 p-4">
                <h3 className="font-bold text-base" style={{ color: "var(--paper)" }}>{c.name}</h3>
                <p className="text-xs" style={{ color: "rgba(247,243,236,0.7)" }}>{toFa(count)} محصول</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Product rows (featured / new)                                       */
/* ------------------------------------------------------------------ */

function ProductRow({ title, eyebrow, products, ...cardProps }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs tracking-[0.25em] font-semibold mb-2" style={{ color: "var(--gold)" }}>{eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: "var(--ink)" }}>{title}</h2>
        </div>
        <button onClick={() => cardProps.onOpen && cardProps.setPage && cardProps.setPage("shop")} className="hidden sm:flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--ink)" }}>
          مشاهده همه <ChevronLeft size={16} />
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} {...cardProps} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Promo banner                                                        */
/* ------------------------------------------------------------------ */

function PromoBanner({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="relative rounded-3xl overflow-hidden min-h-[280px] flex items-center">
        <img src={IMG.promo} alt="فروش ویژه" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(20,17,15,0.88), rgba(20,17,15,0.35))" }} />
        <div className="relative z-10 p-8 sm:p-14 max-w-lg">
          <p className="text-xs tracking-[0.3em] font-semibold mb-4" style={{ color: "var(--gold)" }}>فروش ویژه تابستانه</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: "var(--paper)" }}>تا ۵۰٪ تخفیف</h2>
          <p className="text-sm mb-7" style={{ color: "rgba(247,243,236,0.7)" }}>روی مجموعه منتخبی از کالکشن‌های پرنیان، تا پایان موجودی انبار.</p>
          <button onClick={() => setPage("shop")} className="px-7 py-3.5 rounded-full text-sm font-bold" style={{ background: "var(--gold)", color: "var(--ink)" }}>
            مشاهده تخفیف‌ها
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why us                                                               */
/* ------------------------------------------------------------------ */

function WhyUs() {
  const items = [
    { icon: Truck, title: "ارسال سریع", desc: "ارسال به سراسر ایران، حداکثر ظرف ۲ روز کاری" },
    { icon: ShieldCheck, title: "ضمانت کیفیت", desc: "۷ روز ضمانت بازگشت کالا بدون قید و شرط" },
    { icon: BadgeCheck, title: "پرداخت امن", desc: "درگاه پرداخت مستقیم و رمزنگاری‌شده" },
    { icon: Headphones, title: "پشتیبانی ۲۴ ساعته", desc: "پاسخگویی سریع در تمام روزهای هفته" },
  ];
  return (
    <section className="py-16" style={{ background: "var(--sand)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl" style={{ background: "var(--paper)" }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "var(--ink)" }}>
              <it.icon size={20} color="var(--gold)" />
            </div>
            <h3 className="font-bold text-sm" style={{ color: "var(--ink)" }}>{it.title}</h3>
            <p className="text-xs leading-6" style={{ color: "var(--stone)" }}>{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reviews                                                              */
/* ------------------------------------------------------------------ */

function Reviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <SectionEyebrow>نظرات مشتریان</SectionEyebrow>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-10" style={{ color: "var(--ink)" }}>حرف مشتری‌های پرنیان</h2>
      <div className="grid sm:grid-cols-3 gap-5">
        {REVIEWS.map((r, i) => (
          <div key={i} className="rounded-2xl p-6" style={{ background: "var(--paper)", border: "1px solid rgba(20,17,15,0.08)" }}>
            <Stars rating={r.rating} size={14} />
            <p className="text-sm leading-8 my-4" style={{ color: "var(--ink)" }}>{r.text}</p>
            <div className="flex items-center gap-3 mt-4">
              <img src={r.img} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold" style={{ color: "var(--ink)" }}>{r.name}</p>
                <p className="text-xs" style={{ color: "var(--stone)" }}>{r.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */

function Newsletter({ toast }) {
  const [email, setEmail] = useState("");
  return (
    <section className="py-16" style={{ background: "var(--ink)" }}>
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <Mail size={26} color="var(--gold)" className="mx-auto mb-4" />
        <h2 className="text-2xl font-extrabold mb-2" style={{ color: "var(--paper)" }}>۱۰٪ تخفیف اولین خرید</h2>
        <p className="text-sm mb-7" style={{ color: "rgba(247,243,236,0.6)" }}>در خبرنامه پرنیان عضو شو و از تخفیف‌های ویژه باخبر شو.</p>
        <form
          onSubmit={(e) => { e.preventDefault(); if (email) { toast("عضویت شما با موفقیت ثبت شد ✓"); setEmail(""); } }}
          className="flex items-center gap-2 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ایمیل شما"
            className="flex-1 px-4 py-3.5 rounded-full text-sm outline-none"
            style={{ background: "rgba(247,243,236,0.1)", color: "var(--paper)", border: "1px solid rgba(247,243,236,0.2)" }}
          />
          <button type="submit" className="px-6 py-3.5 rounded-full text-sm font-bold shrink-0" style={{ background: "var(--gold)", color: "var(--ink)" }}>
            عضویت
          </button>
        </form>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */

function Footer({ setPage }) {
  return (
    <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(247,243,236,0.08)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <span className="text-xl font-extrabold" style={{ color: "var(--paper)" }}>پرنیان</span>
          <p className="text-xs leading-7 mt-3" style={{ color: "rgba(247,243,236,0.55)" }}>
            فروشگاه اینترنتی پوشاک مدرن ایرانی؛ طراحی خاص، کیفیت مطمئن.
          </p>
          <div className="flex items-center gap-3 mt-4">
            {["اینستاگرام", "تلگرام", "واتساپ"].map((s) => (
              <span key={s} className="text-[11px] px-2.5 py-1 rounded-full" style={{ border: "1px solid rgba(247,243,236,0.2)", color: "rgba(247,243,236,0.7)" }}>{s}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-4" style={{ color: "var(--paper)" }}>لینک‌های سریع</h4>
          <ul className="flex flex-col gap-2.5 text-xs" style={{ color: "rgba(247,243,236,0.55)" }}>
            <li><button onClick={() => setPage("home")}>صفحه اصلی</button></li>
            <li><button onClick={() => setPage("shop")}>فروشگاه</button></li>
            <li><button onClick={() => setPage("wishlist")}>علاقه‌مندی‌ها</button></li>
            <li><button>درباره ما</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-4" style={{ color: "var(--paper)" }}>دسته‌بندی‌ها</h4>
          <ul className="flex flex-col gap-2.5 text-xs" style={{ color: "rgba(247,243,236,0.55)" }}>
            {CATEGORIES.slice(0, 4).map((c) => <li key={c.id}>{c.name}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold mb-4" style={{ color: "var(--paper)" }}>اطلاعات تماس</h4>
          <ul className="flex flex-col gap-2.5 text-xs" style={{ color: "rgba(247,243,236,0.55)" }}>
            <li>تهران، خیابان ولیعصر</li>
            <li dir="ltr" className="text-right">۰۲۱-۸۸۷۷۶۶۵۵</li>
            <li dir="ltr" className="text-right">info@parnian-store.ir</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-5 text-center text-[11px]" style={{ borderColor: "rgba(247,243,236,0.08)", color: "rgba(247,243,236,0.4)" }}>
        © تمامی حقوق برای فروشگاه پرنیان محفوظ است — ۱۴۰۵
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Cart drawer                                                         */
/* ------------------------------------------------------------------ */

function CartDrawer({ open, onClose, cart, updateQty, removeItem, subtotal, setPage }) {
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div className="absolute inset-0 transition-opacity duration-300" style={{ background: "rgba(20,17,15,0.5)", opacity: open ? 1 : 0 }} onClick={onClose} />
      <div
        className="absolute top-0 left-0 h-full w-full sm:w-[400px] flex flex-col transition-transform duration-300"
        style={{ background: "var(--paper)", transform: open ? "translateX(0)" : "translateX(-100%)" }}
      >
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "rgba(20,17,15,0.08)" }}>
          <h3 className="font-bold text-base">سبد خرید ({toFa(cart.reduce((s, i) => s + i.qty, 0))})</h3>
          <button onClick={onClose}><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <ShoppingBag size={40} style={{ color: "var(--stone)" }} />
              <p className="text-sm" style={{ color: "var(--stone)" }}>سبد خرید شما خالی است</p>
              <button onClick={() => { onClose(); setPage("shop"); }} className="text-xs font-bold px-4 py-2 rounded-full" style={{ background: "var(--ink)", color: "var(--paper)" }}>مشاهده محصولات</button>
            </div>
          ) : cart.map((item) => (
            <div key={item.key} className="flex gap-3">
              <img src={item.img} alt={item.name} className="w-20 h-24 object-cover rounded-xl shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{item.name}</p>
                <p className="text-[11px] mt-0.5" style={{ color: "var(--stone)" }}>سایز: {item.size} · رنگ: {COLORS.find(c => c.id === item.color)?.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 rounded-full px-1" style={{ background: "var(--sand)" }}>
                    <button onClick={() => updateQty(item.key, item.qty - 1)} className="w-6 h-6 flex items-center justify-center"><Minus size={12} /></button>
                    <span className="text-xs font-bold w-4 text-center">{toFa(item.qty)}</span>
                    <button onClick={() => updateQty(item.key, item.qty + 1)} className="w-6 h-6 flex items-center justify-center"><Plus size={12} /></button>
                  </div>
                  <button onClick={() => removeItem(item.key)} style={{ color: "var(--stone)" }}><Trash2 size={15} /></button>
                </div>
                <p className="text-xs font-bold mt-1.5">{rial(item.finalPrice * item.qty)}</p>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="p-5 border-t" style={{ borderColor: "rgba(20,17,15,0.08)" }}>
            <div className="flex items-center justify-between text-sm mb-4">
              <span style={{ color: "var(--stone)" }}>جمع کل</span>
              <span className="font-bold text-base">{rial(subtotal)}</span>
            </div>
            <button
              onClick={() => { onClose(); setPage("checkout"); }}
              className="w-full py-3.5 rounded-full text-sm font-bold"
              style={{ background: "var(--ink)", color: "var(--paper)" }}
            >
              ادامه فرآیند خرید
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quick view modal                                                     */
/* ------------------------------------------------------------------ */

function QuickView({ product, onClose, onAddCart, onOpen }) {
  const [color, setColor] = useState(product?.colors[0]);
  const [size, setSize] = useState(product?.sizes[0]);
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0" style={{ background: "rgba(20,17,15,0.55)" }} onClick={onClose} />
      <div className="relative w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl overflow-hidden grid sm:grid-cols-2 max-h-[90vh] overflow-y-auto" style={{ background: "var(--paper)" }}>
        <button onClick={onClose} className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--paper)" }}><X size={16} /></button>
        <img src={product.img} alt={product.name} className="w-full h-64 sm:h-full object-cover" />
        <div className="p-6 flex flex-col gap-3">
          <span className="text-[11px]" style={{ color: "var(--stone)" }}>{CATEGORIES.find((c) => c.id === product.cat)?.name}</span>
          <h3 className="text-lg font-bold">{product.name}</h3>
          <Stars rating={product.rating} />
          <Price price={product.price} discount={product.discount} />
          <p className="text-xs leading-6" style={{ color: "var(--stone)" }}>{product.desc}</p>
          <div>
            <p className="text-xs font-semibold mb-2">رنگ</p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} className="w-7 h-7 rounded-full border-2" style={{ background: COLORS.find(x => x.id === c)?.hex, borderColor: color === c ? "var(--gold)" : "transparent" }} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold mb-2">سایز</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: size === s ? "var(--ink)" : "var(--sand)", color: size === s ? "var(--paper)" : "var(--ink)" }}>{s}</button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            <button onClick={() => { onAddCart(product, color, size); onClose(); }} className="flex-1 py-3 rounded-full text-sm font-bold" style={{ background: "var(--ink)", color: "var(--paper)" }}>افزودن به سبد</button>
            <button onClick={() => { onClose(); onOpen(product); }} className="px-4 py-3 rounded-full text-sm font-semibold border" style={{ borderColor: "rgba(20,17,15,0.15)" }}>جزئیات</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shop page                                                            */
/* ------------------------------------------------------------------ */

function ShopPage({ initialCat, onOpen, onAddCart, onToggleWish, wishlist, onQuickView, search }) {
  const [cat, setCat] = useState(initialCat || "all");
  const [priceMax, setPriceMax] = useState(5000000);
  const [sizeF, setSizeF] = useState(null);
  const [colorF, setColorF] = useState(null);
  const [sort, setSort] = useState("popular");
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPageNum] = useState(1);
  const PER_PAGE = 8;

  useEffect(() => setCat(initialCat || "all"), [initialCat]);
  useEffect(() => setPageNum(1), [cat, priceMax, sizeF, colorF, sort, search]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && p.finalPrice <= priceMax);
    if (sizeF) list = list.filter((p) => p.sizes.includes(sizeF));
    if (colorF) list = list.filter((p) => p.colors.includes(colorF));
    if (search) list = list.filter((p) => p.name.includes(search) || p.desc.includes(search));
    if (sort === "price_asc") list = [...list].sort((a, b) => a.finalPrice - b.finalPrice);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.finalPrice - a.finalPrice);
    if (sort === "newest") list = [...list].sort((a, b) => b.isNew - a.isNew);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [cat, priceMax, sizeF, colorF, sort, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const FilterPanel = (
    <div className="flex flex-col gap-7">
      <div>
        <h4 className="text-sm font-bold mb-3">دسته‌بندی</h4>
        <div className="flex flex-col gap-1.5">
          <button onClick={() => setCat("all")} className="text-right text-xs py-1.5" style={{ color: cat === "all" ? "var(--ink)" : "var(--stone)", fontWeight: cat === "all" ? 700 : 400 }}>همه محصولات</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className="text-right text-xs py-1.5" style={{ color: cat === c.id ? "var(--ink)" : "var(--stone)", fontWeight: cat === c.id ? 700 : 400 }}>{c.name}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold mb-3">قیمت</h4>
        <input type="range" min="500000" max="5000000" step="100000" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-current" style={{ accentColor: "var(--gold)" }} />
        <p className="text-xs mt-2" style={{ color: "var(--stone)" }}>تا {rial(priceMax)}</p>
      </div>
      <div>
        <h4 className="text-sm font-bold mb-3">سایز</h4>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button key={s} onClick={() => setSizeF(sizeF === s ? null : s)} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ background: sizeF === s ? "var(--ink)" : "var(--sand)", color: sizeF === s ? "var(--paper)" : "var(--ink)" }}>{s}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold mb-3">رنگ</h4>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button key={c.id} onClick={() => setColorF(colorF === c.id ? null : c.id)} className="w-7 h-7 rounded-full border-2" style={{ background: c.hex, borderColor: colorF === c.id ? "var(--gold)" : "rgba(0,0,0,0.1)" }} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs mb-1" style={{ color: "var(--stone)" }}>صفحه اصلی / فروشگاه</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{cat === "all" ? "همه محصولات" : CATEGORIES.find((c) => c.id === cat)?.name}</h1>
      </div>
      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        <aside className="hidden lg:block">{FilterPanel}</aside>

        <div>
          <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
            <button onClick={() => setFiltersOpen(true)} className="lg:hidden flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg" style={{ background: "var(--sand)" }}>
              <SlidersHorizontal size={14} /> فیلترها
            </button>
            <p className="text-xs" style={{ color: "var(--stone)" }}>{toFa(filtered.length)} محصول</p>
            <div className="flex items-center gap-2 mr-auto">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-xs px-3 py-2 rounded-lg outline-none" style={{ background: "var(--sand)" }}>
                <option value="popular">محبوب‌ترین</option>
                <option value="newest">جدیدترین</option>
                <option value="price_asc">ارزان‌ترین</option>
                <option value="price_desc">گران‌ترین</option>
                <option value="rating">پرامتیازترین</option>
              </select>
              <button onClick={() => setView("grid")} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: view === "grid" ? "var(--ink)" : "var(--sand)", color: view === "grid" ? "var(--paper)" : "var(--ink)" }}><LayoutGrid size={14} /></button>
              <button onClick={() => setView("list")} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: view === "list" ? "var(--ink)" : "var(--sand)", color: view === "list" ? "var(--paper)" : "var(--ink)" }}><List size={14} /></button>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3">
              <Search size={32} style={{ color: "var(--stone)" }} />
              <p className="text-sm" style={{ color: "var(--stone)" }}>محصولی با این مشخصات پیدا نشد</p>
            </div>
          ) : (
            <div className={view === "grid" ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5" : "flex flex-col gap-4"}>
              {pageItems.map((p) => view === "grid" ? (
                <ProductCard key={p.id} product={p} onOpen={onOpen} onAddCart={(pr) => onAddCart(pr)} onToggleWish={onToggleWish} isWished={wishlist.some((w) => w.id === p.id)} onQuickView={onQuickView} />
              ) : (
                <div key={p.id} className="flex gap-4 p-3 rounded-2xl" style={{ background: "var(--paper)", border: "1px solid rgba(20,17,15,0.07)" }}>
                  <img src={p.img} alt={p.name} className="w-28 h-32 object-cover rounded-xl cursor-pointer shrink-0" onClick={() => onOpen(p)} />
                  <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
                    <h3 className="text-sm font-bold cursor-pointer" onClick={() => onOpen(p)}>{p.name}</h3>
                    <p className="text-xs line-clamp-1" style={{ color: "var(--stone)" }}>{p.desc}</p>
                    <Stars rating={p.rating} />
                    <Price price={p.price} discount={p.discount} />
                  </div>
                  <button onClick={() => onAddCart(p)} className="self-center px-4 py-2.5 rounded-full text-xs font-bold h-fit shrink-0" style={{ background: "var(--ink)", color: "var(--paper)" }}>افزودن</button>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button disabled={page === 1} onClick={() => setPageNum((p) => p - 1)} className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30" style={{ background: "var(--sand)" }}><ChevronRight size={14} /></button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPageNum(i + 1)} className="w-8 h-8 rounded-lg text-xs font-bold" style={{ background: page === i + 1 ? "var(--ink)" : "var(--sand)", color: page === i + 1 ? "var(--paper)" : "var(--ink)" }}>{toFa(i + 1)}</button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPageNum((p) => p + 1)} className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30" style={{ background: "var(--sand)" }}><ChevronLeft size={14} /></button>
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0" style={{ background: "rgba(20,17,15,0.5)" }} onClick={() => setFiltersOpen(false)} />
          <div className="absolute top-0 right-0 h-full w-72 p-5 overflow-y-auto" style={{ background: "var(--paper)" }}>
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold">فیلترها</span>
              <button onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Product page                                                        */
/* ------------------------------------------------------------------ */

function ProductPage({ product, onAddCart, onOpen, onToggleWish, isWished }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(product.img);
  const [tab, setTab] = useState("desc");

  useEffect(() => { setColor(product.colors[0]); setSize(product.sizes[0]); setQty(1); setImg(product.img); setTab("desc"); }, [product]);

  const related = PRODUCTS.filter((p) => p.cat === product.cat && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <p className="text-xs mb-6" style={{ color: "var(--stone)" }}>صفحه اصلی / {CATEGORIES.find((c) => c.id === product.cat)?.name} / {product.name}</p>
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <div className="rounded-3xl overflow-hidden aspect-[4/5] mb-3">
            <img src={img} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-3">
            {[product.img, product.img2].map((src, i) => (
              <button key={i} onClick={() => setImg(src)} className="w-20 h-24 rounded-xl overflow-hidden border-2" style={{ borderColor: img === src ? "var(--gold)" : "transparent" }}>
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="text-xs" style={{ color: "var(--stone)" }}>{CATEGORIES.find((c) => c.id === product.cat)?.name}</span>
          <h1 className="text-2xl font-extrabold mt-1 mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <Stars rating={product.rating} />
            <span className="text-xs" style={{ color: "var(--stone)" }}>({toFa(product.reviews)} نظر)</span>
          </div>
          <Price price={product.price} discount={product.discount} />
          <p className="text-sm leading-7 mt-5" style={{ color: "var(--stone)" }}>{product.desc}</p>

          <div className="mt-6">
            <p className="text-xs font-semibold mb-2.5">رنگ: {COLORS.find((c) => c.id === color)?.name}</p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} className="w-8 h-8 rounded-full border-2" style={{ background: COLORS.find(x => x.id === c)?.hex, borderColor: color === c ? "var(--gold)" : "rgba(0,0,0,0.12)" }} />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold mb-2.5">سایز: {size}</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className="px-3.5 py-2 rounded-lg text-xs font-semibold" style={{ background: size === s ? "var(--ink)" : "var(--sand)", color: size === s ? "var(--paper)" : "var(--ink)" }}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full" style={{ background: product.stock > 5 ? "#3E7B4F" : "#B6863C" }} />
            <span style={{ color: "var(--stone)" }}>{product.stock > 5 ? "موجود در انبار" : `تنها ${toFa(product.stock)} عدد باقی مانده`}</span>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center gap-3 rounded-full px-3 py-2" style={{ background: "var(--sand)" }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button>
              <span className="text-sm font-bold w-5 text-center">{toFa(qty)}</span>
              <button onClick={() => setQty((q) => q + 1)}><Plus size={14} /></button>
            </div>
            <button onClick={() => onAddCart(product, color, size, qty)} className="flex-1 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2" style={{ background: "var(--ink)", color: "var(--paper)" }}>
              <ShoppingBag size={16} /> افزودن به سبد
            </button>
            <button onClick={() => onToggleWish(product)} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--sand)" }}>
              <Heart size={18} fill={isWished ? "var(--gold)" : "none"} />
            </button>
          </div>
          <button className="w-full mt-3 py-3.5 rounded-full text-sm font-bold border-2" style={{ borderColor: "var(--ink)" }}>خرید فوری</button>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex gap-6 border-b overflow-x-auto" style={{ borderColor: "rgba(20,17,15,0.1)" }}>
          {[{ id: "desc", label: "توضیحات" }, { id: "spec", label: "مشخصات" }, { id: "rev", label: "نظرات" }].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className="pb-3 text-sm font-semibold whitespace-nowrap" style={{ color: tab === t.id ? "var(--ink)" : "var(--stone)", borderBottom: tab === t.id ? "2px solid var(--gold)" : "2px solid transparent" }}>{t.label}</button>
          ))}
        </div>
        <div className="py-7 text-sm leading-8" style={{ color: "var(--stone)" }}>
          {tab === "desc" && <p>{product.desc} این محصول با دقت در بهترین کارگاه‌های تولید داخلی دوخته شده و از پارچه با کیفیت بالا استفاده شده است.</p>}
          {tab === "spec" && (
            <ul className="grid sm:grid-cols-2 gap-3">
              <li>جنس: پارچه درجه یک</li>
              <li>کشور تولید: ایران</li>
              <li>شست‌وشو: ماشین لباسشویی تا ۳۰ درجه</li>
              <li>ضمانت: ۷ روز بازگشت کالا</li>
            </ul>
          )}
          {tab === "rev" && (
            <div className="flex flex-col gap-5">
              {REVIEWS.map((r, i) => (
                <div key={i} className="flex gap-3">
                  <img src={r.img} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold" style={{ color: "var(--ink)" }}>{r.name}</p>
                      <Stars rating={r.rating} size={11} />
                    </div>
                    <p className="text-xs mt-1">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-extrabold mb-6">محصولات مرتبط</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpen} onAddCart={(pr) => onAddCart(pr)} onToggleWish={onToggleWish} isWished={false} onQuickView={() => onOpen(p)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Wishlist page                                                       */
/* ------------------------------------------------------------------ */

function WishlistPage({ wishlist, onOpen, onAddCart, onToggleWish, setPage }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 min-h-[50vh]">
      <h1 className="text-2xl sm:text-3xl font-extrabold mb-8">علاقه‌مندی‌های من</h1>
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Heart size={40} style={{ color: "var(--stone)" }} />
          <p className="text-sm" style={{ color: "var(--stone)" }}>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید</p>
          <button onClick={() => setPage("shop")} className="text-xs font-bold px-5 py-2.5 rounded-full" style={{ background: "var(--ink)", color: "var(--paper)" }}>مشاهده محصولات</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={onOpen} onAddCart={onAddCart} onToggleWish={onToggleWish} isWished={true} onQuickView={onOpen} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Checkout page                                                       */
/* ------------------------------------------------------------------ */

function CheckoutPage({ cart, subtotal, setPage, clearCart, toast, coupon, setCoupon, discountRate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", mobile: "", city: "", address: "", postal: "" });
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("online");
  const [couponInput, setCouponInput] = useState("");

  const shippingCost = shipping === "express" ? 250000 : subtotal > 2000000 ? 0 : 120000;
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal - discount + shippingCost;

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-4">
        <ShoppingBag size={40} style={{ color: "var(--stone)" }} />
        <p className="text-sm" style={{ color: "var(--stone)" }}>سبد خرید شما خالی است</p>
        <button onClick={() => setPage("shop")} className="text-xs font-bold px-5 py-2.5 rounded-full" style={{ background: "var(--ink)", color: "var(--paper)" }}>بازگشت به فروشگاه</button>
      </div>
    );
  }

  const steps = ["اطلاعات ارسال", "روش ارسال", "پرداخت"];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold mb-8">تسویه حساب</h1>
      <div className="flex items-center gap-3 mb-10">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: step > i + 1 ? "var(--gold)" : step === i + 1 ? "var(--ink)" : "var(--sand)", color: step >= i + 1 ? (step > i + 1 ? "var(--ink)" : "var(--paper)") : "var(--stone)" }}>
                {step > i + 1 ? <Check size={13} /> : toFa(i + 1)}
              </div>
              <span className="text-xs font-semibold hidden sm:inline" style={{ color: step >= i + 1 ? "var(--ink)" : "var(--stone)" }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div className="flex-1 h-px" style={{ background: "rgba(20,17,15,0.12)" }} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="rounded-3xl p-6 sm:p-8" style={{ background: "var(--paper)", border: "1px solid rgba(20,17,15,0.08)" }}>
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold mb-1">اطلاعات مشتری</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input placeholder="نام و نام خانوادگی" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "var(--sand)" }} />
                <input placeholder="شماره موبایل" dir="ltr" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="px-4 py-3 rounded-xl text-sm outline-none text-right" style={{ background: "var(--sand)" }} />
              </div>
              <input placeholder="شهر" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "var(--sand)" }} />
              <textarea placeholder="آدرس کامل" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={3} className="px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{ background: "var(--sand)" }} />
              <input placeholder="کد پستی" dir="ltr" value={form.postal} onChange={(e) => setForm({ ...form, postal: e.target.value })} className="px-4 py-3 rounded-xl text-sm outline-none text-right" style={{ background: "var(--sand)" }} />
              <button
                disabled={!form.name || !form.mobile || !form.city || !form.address}
                onClick={() => setStep(2)}
                className="mt-2 py-3.5 rounded-full text-sm font-bold disabled:opacity-40"
                style={{ background: "var(--ink)", color: "var(--paper)" }}
              >
                ادامه
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-3">
              <h3 className="font-bold mb-1">روش ارسال</h3>
              {[
                { id: "standard", label: "ارسال استاندارد (۳ تا ۵ روز کاری)", cost: subtotal > 2000000 ? "رایگان" : rial(120000) },
                { id: "express", label: "ارسال فوری (۱ تا ۲ روز کاری)", cost: rial(250000) },
              ].map((op) => (
                <button key={op.id} onClick={() => setShipping(op.id)} className="flex items-center justify-between p-4 rounded-xl text-right" style={{ background: shipping === op.id ? "var(--sand)" : "transparent", border: `1.5px solid ${shipping === op.id ? "var(--gold)" : "rgba(20,17,15,0.1)"}` }}>
                  <span className="text-sm font-semibold">{op.label}</span>
                  <span className="text-xs font-bold" style={{ color: "var(--gold)" }}>{op.cost}</span>
                </button>
              ))}
              <div className="flex gap-2 mt-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-full text-sm font-bold border" style={{ borderColor: "rgba(20,17,15,0.15)" }}>بازگشت</button>
                <button onClick={() => setStep(3)} className="flex-1 py-3.5 rounded-full text-sm font-bold" style={{ background: "var(--ink)", color: "var(--paper)" }}>ادامه</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-3">
              <h3 className="font-bold mb-1">روش پرداخت</h3>
              {[
                { id: "online", label: "پرداخت آنلاین (درگاه بانکی)" },
                { id: "cod", label: "پرداخت در محل" },
              ].map((op) => (
                <button key={op.id} onClick={() => setPayment(op.id)} className="flex items-center justify-between p-4 rounded-xl text-right" style={{ background: payment === op.id ? "var(--sand)" : "transparent", border: `1.5px solid ${payment === op.id ? "var(--gold)" : "rgba(20,17,15,0.1)"}` }}>
                  <span className="text-sm font-semibold">{op.label}</span>
                  {payment === op.id && <Check size={16} color="var(--gold)" />}
                </button>
              ))}
              <div className="flex gap-2 mt-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-full text-sm font-bold border" style={{ borderColor: "rgba(20,17,15,0.15)" }}>بازگشت</button>
                <button onClick={() => { setStep(4); clearCart(); toast("سفارش شما با موفقیت ثبت شد ✓"); }} className="flex-1 py-3.5 rounded-full text-sm font-bold" style={{ background: "var(--ink)", color: "var(--paper)" }}>ثبت نهایی سفارش</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center text-center gap-4 py-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}><Check size={28} color="var(--ink)" /></div>
              <h3 className="text-xl font-extrabold">سفارش شما ثبت شد!</h3>
              <p className="text-sm max-w-sm" style={{ color: "var(--stone)" }}>از خرید شما سپاسگزاریم. جزئیات سفارش به شماره موبایل شما پیامک خواهد شد.</p>
              <button onClick={() => setPage("home")} className="text-xs font-bold px-6 py-3 rounded-full mt-2" style={{ background: "var(--ink)", color: "var(--paper)" }}>بازگشت به صفحه اصلی</button>
            </div>
          )}
        </div>

        {step !== 4 && (
          <div className="rounded-3xl p-6 h-fit" style={{ background: "var(--sand)" }}>
            <h3 className="font-bold mb-4 text-sm">خلاصه سفارش</h3>
            <div className="flex flex-col gap-3 mb-5 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  <img src={item.img} alt={item.name} className="w-12 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <p className="text-[10px]" style={{ color: "var(--stone)" }}>{toFa(item.qty)} عدد · {item.size}</p>
                  </div>
                  <span className="text-xs font-bold shrink-0">{rial(item.finalPrice * item.qty)}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mb-4">
              <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="کد تخفیف" className="flex-1 px-3 py-2.5 rounded-lg text-xs outline-none" style={{ background: "var(--paper)" }} />
              <button onClick={() => { if (couponInput.trim().toUpperCase() === "PARNIAN10") { setCoupon(0.1); toast("کد تخفیف اعمال شد ✓"); } else { toast("کد تخفیف نامعتبر است"); } }} className="px-3.5 py-2.5 rounded-lg text-xs font-bold" style={{ background: "var(--ink)", color: "var(--paper)" }}>اعمال</button>
            </div>
            <div className="flex flex-col gap-2 text-xs pt-3 border-t" style={{ borderColor: "rgba(20,17,15,0.12)" }}>
              <div className="flex justify-between"><span style={{ color: "var(--stone)" }}>جمع جزء</span><span>{rial(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between"><span style={{ color: "var(--stone)" }}>تخفیف</span><span>−{rial(discount)}</span></div>}
              <div className="flex justify-between"><span style={{ color: "var(--stone)" }}>هزینه ارسال</span><span>{shippingCost === 0 ? "رایگان" : rial(shippingCost)}</span></div>
              <div className="flex justify-between text-sm font-extrabold pt-2 border-t mt-1" style={{ borderColor: "rgba(20,17,15,0.12)" }}><span>جمع کل</span><span>{rial(total)}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Toast                                                                */
/* ------------------------------------------------------------------ */

function ToastHost({ toasts }) {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center">
      {toasts.map((t) => (
        <div key={t.id} className="px-5 py-3 rounded-full text-xs font-semibold shadow-xl animate-[fadeIn_0.2s_ease]" style={{ background: "var(--ink)", color: "var(--paper)" }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                  */
/* ------------------------------------------------------------------ */

export default function App() {
  const [page, setPageRaw] = useState("home");
  const [selectedCat, setSelectedCat] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [toasts, setToasts] = useState([]);
  const [coupon, setCoupon] = useState(0);

  const setPage = (p) => { setPageRaw(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const toast = (msg) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
  };

  const addToCart = (product, color, size, qty = 1) => {
    const c = color || product.colors[0];
    const s = size || product.sizes[0];
    const key = `${product.id}-${c}-${s}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { key, id: product.id, name: product.name, img: product.img, finalPrice: product.finalPrice, color: c, size: s, qty }];
    });
    toast("به سبد خرید اضافه شد ✓");
  };

  const updateQty = (key, qty) => {
    if (qty < 1) return;
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  };
  const removeItem = (key) => setCart((prev) => prev.filter((i) => i.key !== key));
  const clearCart = () => setCart([]);

  const toggleWish = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) { toast("از علاقه‌مندی‌ها حذف شد"); return prev.filter((p) => p.id !== product.id); }
      toast("به علاقه‌مندی‌ها اضافه شد ✓");
      return [...prev, product];
    });
  };

  const openProduct = (product) => { setSelectedProduct(product); setPage("product"); };
  const openCategory = (catId) => { setSelectedCat(catId); setPage("shop"); };

  const subtotal = cart.reduce((s, i) => s + i.finalPrice * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const cardProps = { onOpen: openProduct, onAddCart: (p) => addToCart(p), onToggleWish: toggleWish, onQuickView: setQuickViewProduct };

  return (
    <div dir="rtl" className="min-h-screen" style={{
      "--ink": "#14110F", "--paper": "#F7F3EC", "--sand": "#EDE6D8", "--stone": "#8A8073", "--gold": "#B6863C",
      fontFamily: "'Vazirmatn', sans-serif", background: "var(--paper)", color: "var(--ink)",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'Vazirmatn', sans-serif; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: #d8d0c2; border-radius: 8px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        input[type=range] { height: 4px; border-radius: 4px; background: #d8d0c2; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: var(--gold); cursor: pointer; }
      `}</style>

      <Header page={page} setPage={setPage} cartCount={cartCount} wishCount={wishlist.length} onCartClick={() => setCartOpen(true)} search={search} setSearch={setSearch} />

      {page === "home" && (
        <>
          <Hero setPage={setPage} />
          <MotifDivider />
          <CategoryGrid onSelect={openCategory} />
          <ProductRow title="محصولات ویژه" eyebrow="منتخب پرنیان" products={PRODUCTS.filter((p) => p.featured)} setPage={setPage} {...cardProps} isWished={undefined} />
          <MotifDivider />
          <ProductRow title="جدیدترین‌ها" eyebrow="تازه از راه رسیده" products={PRODUCTS.filter((p) => p.isNew)} setPage={setPage} {...cardProps} isWished={undefined} />
          <PromoBanner setPage={setPage} />
          <WhyUs />
          <Reviews />
          <Newsletter toast={toast} />
        </>
      )}

      {page === "shop" && (
        <ShopPage
          initialCat={selectedCat}
          onOpen={openProduct}
          onAddCart={(p) => addToCart(p)}
          onToggleWish={toggleWish}
          wishlist={wishlist}
          onQuickView={setQuickViewProduct}
          search={search}
        />
      )}

      {page === "product" && selectedProduct && (
        <ProductPage
          product={selectedProduct}
          onAddCart={addToCart}
          onOpen={openProduct}
          onToggleWish={toggleWish}
          isWished={wishlist.some((w) => w.id === selectedProduct.id)}
        />
      )}

      {page === "wishlist" && (
        <WishlistPage wishlist={wishlist} onOpen={openProduct} onAddCart={(p) => addToCart(p)} onToggleWish={toggleWish} setPage={setPage} />
      )}

      {page === "checkout" && (
        <CheckoutPage cart={cart} subtotal={subtotal} setPage={setPage} clearCart={clearCart} toast={toast} coupon={coupon} setCoupon={setCoupon} discountRate={coupon} />
      )}

      {page === "about" && (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-extrabold mb-5">درباره پرنیان</h1>
          <p className="text-sm leading-8" style={{ color: "var(--stone)" }}>
            پرنیان از سال ۱۴۰۰ با هدف ارائه پوشاکی ساده، باکیفیت و متناسب با سلیقه ایرانی فعالیت خود را آغاز کرد. ما باور داریم مد باید در دسترس، راحت و بادوام باشد؛ به همین دلیل هر قطعه از کالکشن‌های ما با دقت طراحی و از بهترین پارچه‌های داخلی و وارداتی تولید می‌شود.
          </p>
        </div>
      )}

      {page === "contact" && (
        <div className="max-w-xl mx-auto px-4 py-20">
          <h1 className="text-3xl font-extrabold mb-8 text-center">تماس با ما</h1>
          <div className="flex flex-col gap-4 rounded-3xl p-7" style={{ background: "var(--sand)" }}>
            <input placeholder="نام شما" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "var(--paper)" }} />
            <input placeholder="ایمیل" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: "var(--paper)" }} />
            <textarea placeholder="پیام شما" rows={4} className="px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{ background: "var(--paper)" }} />
            <button onClick={() => toast("پیام شما ارسال شد ✓")} className="py-3.5 rounded-full text-sm font-bold" style={{ background: "var(--ink)", color: "var(--paper)" }}>ارسال پیام</button>
          </div>
        </div>
      )}

      <Footer setPage={setPage} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} updateQty={updateQty} removeItem={removeItem} subtotal={subtotal} setPage={setPage} />

      {quickViewProduct && (
        <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} onAddCart={(p, c, s) => addToCart(p, c, s)} onOpen={openProduct} />
      )}

      <ToastHost toasts={toasts} />
    </div>
  );
}
