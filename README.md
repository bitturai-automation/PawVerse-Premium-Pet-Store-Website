# 🐾 PawVerse — Premium Pet Store Website

A 9-page, fully static e-commerce website for a premium pet store — built with plain HTML/CSS/JS
(no build step, no framework, no server required). Open `index.html` in any browser and the whole
site works.

---

## 📁 What's in this folder

```
pawverse-website/
├── index.html      → Home page
├── shop.html        → Full catalog with filters, sort, grid/list view
├── dogs.html         → Dog products (same filter engine, pre-filtered)
├── cats.html          → Cat products (same filter engine, pre-filtered)
├── deals.html          → Sale items only + live countdown
├── care.html             → Pet Care blog with category tabs
├── adopt.html              → Adoptable pets with species filter
├── vet.html                 → Vet appointment booking form
├── account.html              → Login / Sign Up + mock account dashboard
└── assets/
    ├── styles.css              → Every style on every page (one shared file)
    └── main.js                  → Every interactive behaviour (one shared file)
```

Because every page links the **same** `assets/styles.css` and `assets/main.js`, the whole site
looks and behaves consistently, and a single edit (say, changing the primary color) updates all
9 pages at once.

---

## 🆚 How this is different from a typical AI-generated store mockup

Most quick "pet store website" outputs you'll see elsewhere are a **single pretty homepage** —
nice hero section, some product cards, buttons that don't do anything. This project intentionally
goes further:

| Typical mockup | This project |
|---|---|
| One HTML file, decorative buttons | **9 real pages**, all linked together correctly |
| "Add to Cart" does nothing | Real in-memory cart: quantities, remove, live subtotal, badge count |
| Wishlist heart is just an icon | Click-to-save wishlist with live counter |
| Search bar is decorative | Typing + Enter actually filters the Shop page results |
| Filters are static checkboxes | Category / type / price / rating filters **actually filter** the product grid, live, with sort + grid/list toggle |
| "Book appointment" goes nowhere | Real booking form: pet type picker, date picker, live time-slot grid, confirmation screen |
| No account system | Login / Sign Up with real client-side validation + a **checkout auth-gate** (cart → Checkout → forces sign in/up first, like a real store) |
| Adoption / Blog sections are just images | Working species filter (adopt.html), working topic filter (care.html) |
| Emoji used as icons | Every icon is a hand-drawn inline SVG matching one consistent visual language (no emoji anywhere) |
| Instagram grid is decorative | Click any photo → full lightbox popup with prev/next navigation and keyboard (Esc/←/→) support |
| One-off inline `<style>` per file | Single shared `assets/styles.css` + `assets/main.js` — change once, updates everywhere |

---

## ✅ Problems this build specifically solves

1. **"Buttons don't work" problem** — every button on the site (cart, wishlist, search, filters,
   sort, tabs, booking form, adoption CTA, newsletter form, login/signup) has real JavaScript
   behind it. Nothing is a dead `href="#"`.
2. **"Every page is the same homepage" problem** — Shop, Dogs, Cats, Deals, Pet Care, Adoption,
   Vet Booking and Account are genuinely separate pages with their own layouts, not the homepage
   with a different anchor link.
3. **"No shopping logic" problem** — a shared `PRODUCTS` array in `main.js` powers Shop/Dogs/
   Cats/Deals so all four pages filter, sort, and add-to-cart from the *same* data, instead of
   four disconnected static grids.
4. **"Checkout skips login" problem** — clicking **Checkout** in the cart now checks if you're
   logged in. If not, it opens a Login/Sign Up popup right there (no page reload, cart isn't
   lost), validates the form, and only then continues — mimicking real e-commerce checkout flow.
5. **"Generic template look" problem** — a custom organic "blob" image mask is used as a repeated
   signature shape across the hero, deal banner, and newsletter, instead of the default rounded-
   rectangle-everywhere look most AI-built sites have.
6. **"Broken/placeholder images" problem** — every image is a real, working photo pulled from
   Unsplash (verified URLs), not gray placeholder boxes or broken links.
7. **"No mobile version" problem** — nav collapses to a mobile menu, filter sidebar becomes a
   slide-in drawer, product grids reflow, and the cart/lightbox/auth modals are all touch-friendly.

---

## ⚠️ Known limitation — please read

**There is no backend, database, or server.** This is a static front-end only. That means:

- Cart, wishlist, and login state live in the browser's memory for the *current page* only —
  they reset if you refresh or navigate to a new page. This is normal for a static demo; a real
  store needs a backend (or at minimum `localStorage`) to persist this data.
- "Checkout" and "Book Appointment" show a confirmation UI but don't actually charge a card or
  save a booking anywhere.
- "Log In / Sign Up" accepts any validly-formatted email + 6-character password — it doesn't
  check against real user accounts.

**Next step to make it "real":** connect a backend (Node/Express, Firebase, Supabase, Shopify,
etc.) for products, cart persistence, real auth, and payments. The front-end is already
structured (one `PRODUCTS` array, one `main.js`) to make that swap straightforward.

---

## 🎨 Design system quick reference

- **Colors:** Primary teal `#2D9C8A`, Accent orange `#FF9F43`, Secondary indigo `#4F46E5`,
  Background `#F8FAFC`, Dark `#111827`
- **Fonts:** Space Grotesk (headings), Inter (body), Poppins (buttons/labels)
- **Signature shape:** the organic "blob" image mask (see `.blob-wrap` in `styles.css`)

## ▶️ How to run

No install needed — just open `index.html` in a browser. For the smoothest experience (so
relative links between pages work exactly as expected), you can also serve the folder locally:

```bash
cd pawverse-website
python3 -m http.server 8000
# then visit http://localhost:8000
```
