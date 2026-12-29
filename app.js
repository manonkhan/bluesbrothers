const menuData = [
  // Pizze
  { id: 1, cat: "pizze", price: 8.5, tag: "Organic", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Margherita Wood-Baked", desc: "Organic tomato, mozzarella, fresh basil" }, it: { name: "Margherita a Legna", desc: "Pomodoro bio, mozzarella, basilico fresco" } },
  { id: 2, cat: "pizze", price: 11.0, tag: "Signature", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Blues Brothers Special", desc: "Light dough, sausage, mushrooms & mozzarella" }, it: { name: "Pizza Blues Brothers", desc: "Impasto leggero, salsiccia, funghi e mozzarella" } },
  { id: 3, cat: "pizze", price: 10.0, tag: "Spicy", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Diavola Piccante", desc: "Spicy salami, chili oil, tomato & mozzarella" }, it: { name: "Diavola Piccante", desc: "Salame piccante, olio al peperoncino e mozzarella" } },
  { id: 4, cat: "pizze", price: 10.0, tag: "Organic", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Ortolana Bio", desc: "Grilled garden zucchini, peppers & olives" }, it: { name: "Ortolana Bio", desc: "Zucchine, peperoni grigliati e olive" } },

  // Hamburger (Full Menu from Photo)
  { id: 5, cat: "hamburger", price: 4.0, tag: "Classic", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger Angry", desc: "Beef patty, ketchup & mayonnaise (€6.50 w/ fries)" }, it: { name: "Hamburger Angry", desc: "Hamburger, ketchup e maionese (€6,50 con patatine)" } },
  { id: 6, cat: "hamburger", price: 5.5, tag: "Chicken", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger Milano", desc: "Crispy chicken cutlet, salad, fontina & sauces" }, it: { name: "Hamburger Milano", desc: "Cotoletta di pollo, insalata, fontina e salse" } },
  { id: 7, cat: "hamburger", price: 4.0, tag: "Classic", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger Americano", desc: "Beef patty, fontina cheese, tomato & sauces" }, it: { name: "Hamburger Americano", desc: "Hamburger, fontina, pomodoro e salse" } },
  { id: 8, cat: "hamburger", price: 5.0, tag: "House Fav", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger New York", desc: "Beef, fontina, salad, tomato & onions" }, it: { name: "Hamburger New York", desc: "Hamburger, fontina, insalata, pomodoro e cipolle" } },
  { id: 9, cat: "hamburger", price: 5.0, tag: "Spicy", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger Texas", desc: "Beef, fontina, bacon, onion, tomato & spicy sauce" }, it: { name: "Hamburger Texas", desc: "Hamburger, fontina, pancetta, cipolla e salsa piccante" } },
  { id: 10, cat: "hamburger", price: 7.5, tag: "Double", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Hamburger Il Lurido", desc: "Beef, fontina, bacon, egg, salad, onion & sauces" }, it: { name: "Hamburger Il Lurido", desc: "Hamburger, fontina, pancetta, uovo, insalata e cipolle" } },

  // Paste (Primi)
  { id: 11, cat: "paste", price: 9.0, tag: "Homemade", img: "https://images.unsplash.com/photo-1587740908075-9e245070dfaa?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Ravioli (Burro e Salvia / Ragù)", desc: "Fresh Piedmontese ravioli with your choice of sauce" }, it: { name: "Ravioli (Burro e Salvia / Ragù)", desc: "Ravioli freschi con condimento a scelta" } },
  { id: 12, cat: "paste", price: 9.5, tag: "Organic", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Pansotti (Noci / Speck)", desc: "Traditional pasta with walnut or speck cream sauce" }, it: { name: "Pansotti (Noci / Panna e Speck)", desc: "Pansotti tradizionali alle noci o panna e speck" } },
  { id: 13, cat: "paste", price: 9.0, tag: "Herb", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Trofie al Pesto / Pomodoro", desc: "Hand-rolled trofie with fresh basil pesto or tomato" }, it: { name: "Trofie al Pesto / Pomodoro", desc: "Trofie fresche al pesto di basilico o pomodoro" } },

  // Carne & Pesce (I Nostri Secondi)
  { id: 14, cat: "carne", price: 20.0, tag: "Grill", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Grigliata Mista di Carne", desc: "Sausage, pork chop, chicken, steak & burger" }, it: { name: "Grigliata Mista di Carne", desc: "Salsiccia, braciola, pollo, bistecca e hamburger" } },
  { id: 15, cat: "carne", price: 13.0, tag: "Local", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Costolette d'Agnello", desc: "Grilled lamb chops with seasonal side" }, it: { name: "Costolette d'Agnello", desc: "Costolette d'agnello alla brace con contorno" } },
  { id: 16, cat: "carne", price: 10.0, tag: "Popular", img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Arrosticini con Patatine", desc: "Lamb skewers served with crispy fries" }, it: { name: "Arrosticini d'Agnello", desc: "Arrosticini d'agnello con patatine fritte" } },
  { id: 17, cat: "carne", price: 8.0, tag: "Grill", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Petto di Pollo / Cosce alla Brace", desc: "Char-grilled chicken with roasted potatoes" }, it: { name: "Pollo alla Brace con Patate", desc: "Petto o cosce disossate alla brace con patate" } },
  { id: 18, cat: "carne", price: 8.0, tag: "Classic", img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Salsiccia / Braciola ai Ferri", desc: "Grilled pork chop or sausage with fries" }, it: { name: "Salsiccia / Braciola ai Ferri", desc: "Salsiccia o braciola ai ferri con patatine" } },
  { id: 19, cat: "carne", price: 10.0, tag: "Fish", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Pesce Spada ai Ferri", desc: "Grilled swordfish (€12.00 alla Livornese)" }, it: { name: "Pesce Spada ai Ferri", desc: "Pesce spada ai ferri (€12,00 alla Livornese)" } },

  // Antipasti & Stuzzicherie
  { id: 20, cat: "antipasti", price: 4.0, tag: "Local", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Tomino con Speck alla Piastra", desc: "Grilled local tomino cheese wrapped in speck" }, it: { name: "Tomino con Speck alla Piastra", desc: "Tomino caldo con speck alla piastra" } },
  { id: 21, cat: "antipasti", price: 10.0, tag: "Valle Maira", img: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Gran Misto Formaggi Valle Maira", desc: "Artisan cheeses from Valle Maira" }, it: { name: "Gran Misto Formaggi Valle Maira", desc: "Selezione di formaggi della Valle Maira" } },
  { id: 22, cat: "antipasti", price: 10.0, tag: "Fresh", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Carpaccio di Bufala", desc: "Buffalo mozzarella carpaccio & cherry tomatoes" }, it: { name: "Carpaccio di Bufala", desc: "Carpaccio di bufala con pomodorini" } },
  { id: 23, cat: "antipasti", price: 3.5, tag: "Snack", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Patatine / Olive Ascolane / Anelli", desc: "Crispy fries (€3), stuffed olives or onion rings (€3.50)" }, it: { name: "Patatine / Olive / Anelli di Cipolla", desc: "Patatine (€3), olive ascolane o anelli (€3,50)" } },

  // Insalatone & Poke
  { id: 24, cat: "insalate", price: 7.5, tag: "Fresh", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Insalatona Blues Brothers", desc: "Salad, tomato, mozzarella, grana & prosciutto crudo" }, it: { name: "Insalatona Blues Brothers", desc: "Insalata, pomodoro, mozzarella, grana e crudo" } },
  { id: 25, cat: "insalate", price: 7.5, tag: "Gym Fuel", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Insalatona Giorgina / Boscaiola", desc: "Turkey strips or bresaola, veggies & grana flakes" }, it: { name: "Insalatona Giorgina / Boscaiola", desc: "Straccetti di tacchino o bresaola, verdure e grana" } },
  { id: 26, cat: "insalate", price: 6.9, tag: "Poke", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Crea il Tuo Poke (Piccola)", desc: "Custom rice/farro bowl + 4 veggies + protein (€9.90 Normal)" }, it: { name: "Crea il Tuo Poke (Piccola)", desc: "Base riso/farro + 4 ingredienti + proteina (€9,90 Normale)" } },

  // Dolci & Bar
  { id: 27, cat: "dolci", price: 3.5, tag: "House", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Dolci della Casa", desc: "Homemade daily dessert (€3.00–€4.00)" }, it: { name: "Dolci della Casa", desc: "Dolce artigianale del giorno (€3,00–€4,00)" } },
  { id: 28, cat: "dolci", price: 4.0, tag: "Bar", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&h=400&q=85", en: { name: "Centrifugati & Bar Drinks", desc: "Fresh fruit juice, chinotto or craft beer" }, it: { name: "Centrifugati & Bibite Bar", desc: "Centrifugati di frutta fresca, chinotto o birra" } }
];

// 30 Minimal Customer Reviews (10 per row across 3 rows)
const reviews = [
  { text: "Lightest pizza dough in Valle Maira.", author: "Marco R." },
  { text: "Warm wooden interior, feels like home.", author: "Elena B." },
  { text: "Best stop after the gym or pool.", author: "Luca M." },
  { text: "Fast takeaway and very kind staff.", author: "Giulia T." },
  { text: "Great burgers at honest prices.", author: "Alex D." },
  { text: "Clean tables and cozy music.", author: "Sara P." },
  { text: "Perfect dinner near our campsite.", author: "Thomas K." },
  { text: "Trofie al pesto tasted homemade.", author: "Chiara V." },
  { text: "Easy parking right outside.", author: "Davide L." },
  { text: "Friendly service for families and kids.", author: "Anna G." },

  { text: "Spicy Texas burger is a favorite.", author: "Matteo C." },
  { text: "Loved the wooden chalet bar vibe.", author: "Sophie W." },
  { text: "Fresh organic salads and grilled meat.", author: "Paolo F." },
  { text: "Arrosticini were tender and hot.", author: "Lorenzo S." },
  { text: "Great espresso and relaxing bar.", author: "Nadia H." },
  { text: "Simple menu, everything tastes fresh.", author: "Federico N." },
  { text: "Kids loved the mini pizza.", author: "Roberta Z." },
  { text: "Quick WhatsApp order, zero hassle.", author: "Kevin J." },
  { text: "Authentic local Piedmontese hospitality.", author: "Silvia O." },
  { text: "Always our Friday night spot.", author: "Andrea B." },

  { text: "Crispy crust, never heavy.", author: "Pietro M." },
  { text: "Warm atmosphere on rainy evenings.", author: "Laura C." },
  { text: "Top choice near Dronero & Roccabruna.", author: "Daniel E." },
  { text: "Generous mixed grill for sharing.", author: "Simone R." },
  { text: "Clean kitchen and 100% safe food.", author: "Marta K." },
  { text: "Great craft beer at the bar.", author: "Filippo A." },
  { text: "Cash on delivery worked smoothly.", author: "Greta L." },
  { text: "Pansotti alle noci are delicious.", author: "Enrico T." },
  { text: "Polite staff, fast service.", author: "Valeria P." },
  { text: "Cozy classic music and good food.", author: "Michele D." }
];

const translations = {
  en: {
    brand_sub: "Pizzeria · Ristorante · Bar",
    nav_nearby: "Hospitality",
    nav_bar: "Classic Bar",
    nav_reviews: "Reviews",
    nav_order: "Quick Order",
    nav_cta: "Order Now",
    music_off: "Classic Music",
    music_on: "Playing Blues",
    hero_badge: "Ristorante Pizzeria Bar Blues Brothers",
    hero_title: "Pizzeria Restaurant Café Blues Brothers",
    hero_sub: "Traditional Italian flavors, spicy wood-baked pizzas, organic ingredients, and a cozy classic bar. Order in one click from home and pay Cash on Delivery.",
    hero_btn_order: "Quick Order (Cash on Delivery)",
    hero_btn_wa: "WhatsApp",
    hero_hours: "Tue–Sun · 11:00–14:00 & 18:00–21:00 (Mon Closed)",
    hero_parking: "Free Parking",
    hero_card_note: "Roccabruna · Authentic Wooden Chalet Dining",
    hero_card_map: "Google Maps →",
    hosp_eyebrow: "Trusted Local Hospitality",
    hosp_title: "100% Safe, Organic & Ready For Every Occasion",
    hosp_1_t: "Piscina & Gym Area",
    hosp_1_d: "Steps from Roccabruna Piscina Comunale and nearby gym—ideal for high-protein grills and fresh salads.",
    hosp_2_t: "Valle Maira & Camping",
    hosp_2_d: "Minutes from Valle Maira camping sites, Parco dei Ciciu, and Dronero—welcoming travelers & families.",
    hosp_3_t: "School & Chill Spot",
    hosp_3_d: "Clean, friendly hangout near local schools with fresh burgers, fries, and wood-baked pizza.",
    hosp_4_t: "100% Safe & Organic",
    hosp_4_d: "Traditional wood-fired baking, local Valle Maira cheeses, and fresh organic produce every day.",
    bar_eyebrow: "Premium · Classic · Cozy",
    bar_title: "The Wooden Bar & Classic Music Lounge",
    bar_desc: "Unwind at our handcrafted timber bar with Italian espresso, local craft beers, and evening aperitivi in a warm, classic atmosphere.",
    bar_play: "Play Classic Blues Lounge",
    bar_stop: "Pause Classic Music",
    hero_price_range: "€10–20 per person",
    rev_eyebrow: "4.5 (535 Google reviews) · €10–20 per person",
    map_eyebrow: "Strada Pietro Acchiardi, 12 · Roccabruna (CN)",
    map_title: "2D Map & 3D Street View",
    map_3d: "3D Street View",
    map_2d: "2D Map View",
    map_open_3d: "Open in Google Maps →",
    rev_title: "Guest Reviews",
    order_eyebrow: "Cash on Delivery · Direct POS Invoice",
    order_title: "Pizzeria Ristorante Blues Brothers — Quick Order",
    cat_all: "All",
    inv_label: "POS INVOICE",
    inv_cod: "Cash on Delivery",
    inv_empty: "Select any item to build your POS invoice.",
    inv_sub: "Subtotal",
    inv_del: "Home Delivery",
    inv_total: "Total (Cash on Delivery)",
    form_mode: "Order Type",
    mode_del: "Home / Camping Delivery (+€2.50)",
    mode_pick: "Take Away Pickup (Free)",
    form_name: "Name",
    form_phone: "Phone",
    form_addr: "Location / Address",
    form_notes: "Notes (Optional)",
    form_submit: "Send order",
    pos_img_lbl: "Order Image Ready",
    mob_view_pos: "View POS & Send →",
    bot_btn: "Ask BB",
    bot_sub: "Info · Location · Pricing · Game",
    chip_price: "Pricing",
    chip_loc: "Location & Hours",
    chip_order: "How to Order",
    chip_game: "Play BB Game",
    bot_send: "Send",
    footer_info: "WhatsApp: +39 389 9965136 · Cash on Delivery"
  },
  it: {
    brand_sub: "Pizzeria · Ristorante · Bar",
    nav_nearby: "Ospitalità",
    nav_bar: "Bar Classico",
    nav_reviews: "Recensioni",
    nav_order: "Ordine Rapido",
    nav_cta: "Ordina Ora",
    music_off: "Musica Classica",
    music_on: "In Riproduzione",
    hero_badge: "Ristorante Pizzeria Bar Blues Brothers",
    hero_title: "Pizzeria Restaurant Café Blues Brothers",
    hero_subtitle: "",
    hero_sub: "Sapori tradizionali italiani, pizze a legna, ingredienti biologici e un bar accogliente. Ordina con un clic da casa e paga in Contanti alla Consegna.",
    hero_btn_order: "Ordine Rapido (Contanti)",
    hero_btn_wa: "WhatsApp",
    hero_hours: "Mar–Dom · 11:00–14:00 & 18:00–21:00 (Lun Chiuso)",
    hero_parking: "Parcheggio Gratuito",
    hero_card_note: "Roccabruna · Sala in Legno Stile Baita",
    hero_card_map: "Google Maps →",
    hosp_eyebrow: "Ospitalità Locale di Fiducia",
    hosp_title: "100% Sicuro, Biologico e Pronto per Ogni Occasione",
    hosp_1_t: "Zona Piscina & Palestra",
    hosp_1_d: "A due passi dalla Piscina Comunale e dalla palestra—ideale per grigliate proteiche e insalate fresche.",
    hosp_2_t: "Valle Maira & Camping",
    hosp_2_d: "Vicino ai campeggi della Valle Maira, al Parco dei Ciciu e a Dronero—perfetto per turisti e famiglie.",
    hosp_3_t: "Scuola & Relax",
    hosp_3_d: "Ambiente pulito e amichevole vicino alle scuole con hamburger freschi, patatine e pizza a legna.",
    hosp_4_t: "100% Sicuro & Bio",
    hosp_4_d: "Cottura tradizionale a legna, formaggi della Valle Maira e prodotti biologici freschi ogni giorno.",
    bar_eyebrow: "Classico · Accogliente · Autentico",
    bar_title: "Il Bar in Legno & Classic Music Lounge",
    bar_desc: "Rilassati al nostro bancone in legno con caffè espresso, birre artigianali e aperitivi in un'atmosfera calda e classica.",
    bar_play: "Ascolta Classic Blues Lounge",
    bar_stop: "Pausa Musica",
    hero_price_range: "€10–20 a persona",
    rev_eyebrow: "4.5 (535 Recensioni Google) · €10–20 a persona",
    map_eyebrow: "Strada Pietro Acchiardi, 12 · Roccabruna (CN)",
    map_title: "Mappa 2D & Street View 3D",
    map_3d: "Street View 3D",
    map_2d: "Mappa 2D",
    map_open_3d: "Apri su Google Maps →",
    rev_title: "Recensioni dei Clienti",
    order_eyebrow: "Contanti alla Consegna · Ricevuta POS",
    order_title: "Pizzeria Ristorante Blues Brothers — Ordine Rapido",
    cat_all: "Tutto",
    inv_label: "RICEVUTA POS",
    inv_cod: "Contanti alla Consegna",
    inv_empty: "Seleziona i piatti per creare la ricevuta POS.",
    inv_sub: "Subtotale",
    inv_del: "Consegna a Domicilio",
    inv_total: "Totale (Contanti alla Consegna)",
    form_mode: "Modalità",
    mode_del: "Consegna a Domicilio (+€2,50)",
    mode_pick: "Ritiro al Locale (Gratis)",
    form_name: "Nome",
    form_phone: "Telefono",
    form_addr: "Indirizzo / Luogo",
    form_notes: "Note (Opzionale)",
    form_submit: "Invia ordine",
    pos_img_lbl: "Immagine Ordine Pronta",
    mob_view_pos: "Vedi POS e Invia →",
    bot_btn: "Chiedi a BB",
    bot_sub: "Info · Posizione · Prezzi · Gioco",
    chip_price: "Prezzi",
    chip_loc: "Posizione & Orari",
    chip_order: "Come Ordinare",
    chip_game: "Gioca con BB",
    bot_send: "Invia",
    footer_info: "WhatsApp: +39 389 9965136 · Contanti alla Consegna"
  }
};

let lang = "en";
let activeCat = "all";
let searchQuery = "";
const cart = {};
const invoiceId = "BB-" + Math.floor(1000 + Math.random() * 9000);
document.getElementById("invoiceNumber").textContent = "#" + invoiceId;
const dateEl = document.getElementById("invoiceDate");
if (dateEl) dateEl.textContent = new Date().toLocaleDateString();

// Render 30 Reviews across 3 moving lines (10 each, duplicated for seamless loop)
function renderReviews() {
  const starSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`.repeat(5);
  const chunks = [reviews.slice(0, 10), reviews.slice(10, 20), reviews.slice(20, 30)];
  chunks.forEach((group, idx) => {
    const rowEl = document.getElementById(`revRow${idx + 1}`);
    const html = group
      .map(
        (r) => `
        <article class="rev-pill liquid-glass">
          <div class="rev-stars" aria-hidden="true">${starSvg}</div>
          <p>"${r.text}"</p>
          <span>${r.author}</span>
        </article>`
      )
      .join("");
    rowEl.innerHTML = html + html;
  });
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const filtered = menuData.filter((m) => {
    const catMatch = activeCat === "all" || m.cat === activeCat;
    const text = `${m[lang].name} ${m[lang].desc} ${m.tag}`.toLowerCase();
    const searchMatch = !searchQuery || text.includes(searchQuery);
    return catMatch && searchMatch;
  });
  grid.innerHTML = filtered
    .map((item) => {
      const qty = cart[item.id] || 0;
      const copy = item[lang];
      return `
        <article class="menu-item-card liquid-glass">
          <div class="item-head-with-img">
            <img class="food-round-thumb" src="${item.img}" alt="${copy.name}" loading="lazy" referrerpolicy="no-referrer" />
            <div class="item-text-col">
              <div class="item-top">
                <h4>${copy.name}</h4>
                <span class="item-price">€${item.price.toFixed(2)}</span>
              </div>
              <p class="item-desc">${copy.desc}</p>
            </div>
          </div>
          <div class="qty-bar">
            <span class="item-tag">${item.tag}</span>
            <div class="qty-controls">
              <button type="button" class="qty-btn minus" data-id="${item.id}" aria-label="Remove">−</button>
              <span>${qty}</span>
              <button type="button" class="qty-btn plus" data-id="${item.id}" aria-label="Add">+</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const delta = btn.classList.contains("plus") ? 1 : -1;
      cart[id] = Math.max(0, (cart[id] || 0) + delta);
      renderMenu();
      renderInvoice();
    });
  });
}

function renderInvoice() {
  const container = document.getElementById("invoiceItems");
  const selected = menuData.filter((m) => (cart[m.id] || 0) > 0);
  const mode = document.getElementById("orderMode").value;
  const delCost = mode === "delivery" ? 2.5 : 0;

  document.getElementById("delFee").textContent = delCost > 0 ? `€${delCost.toFixed(2)}` : lang === "it" ? "GRATIS" : "FREE";

  const mobBar = document.getElementById("mobileCartBar");
  const mobSum = document.getElementById("mobileCartSummary");

  if (!selected.length) {
    container.innerHTML = `<p class="empty-msg">${translations[lang].inv_empty}</p>`;
    document.getElementById("subTotal").textContent = "€0.00";
    document.getElementById("grandTotal").textContent = "€0.00";
    if (mobBar) mobBar.hidden = true;
    return;
  }

  let sub = 0;
  let totalQty = 0;
  container.innerHTML = selected
    .map((m) => {
      const q = cart[m.id];
      totalQty += q;
      const line = q * m.price;
      sub += line;
      return `<div class="inv-line"><span>${q}x ${m[lang].name}</span><strong>€${line.toFixed(2)}</strong></div>`;
    })
    .join("");

  const grand = sub + delCost;
  document.getElementById("subTotal").textContent = `€${sub.toFixed(2)}`;
  document.getElementById("grandTotal").textContent = `€${grand.toFixed(2)}`;
  if (mobBar && mobSum) {
    mobSum.textContent = `${totalQty} ${lang === "it" ? "piatti" : "items"} · €${grand.toFixed(2)}`;
    mobBar.hidden = false;
  }

  // Live update White POS Order Image Preview
  const previewWrap = document.getElementById("posPreviewWrap");
  const previewImg = document.getElementById("posPreviewImg");
  if (previewWrap && previewImg) {
    const items = selected.map((m) => ({ qty: cart[m.id], name: m[lang].name, line: cart[m.id] * m.price }));
    const canvas = generateWhitePosImage({
      invoiceId,
      items,
      sub,
      delCost,
      grand,
      name: document.getElementById("custName").value.trim() || "Guest",
      phone: document.getElementById("custPhone").value.trim() || "-",
      addr: document.getElementById("custAddr").value.trim() || "Roccabruna (CN)",
      notes: document.getElementById("custNotes").value.trim()
    });
    previewImg.src = canvas.toDataURL("image/png");
    previewWrap.hidden = false;
  }
}

function setLanguage(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  renderMenu();
  renderInvoice();
}

document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));
document.querySelectorAll(".cat-tab").forEach((t) => {
  t.addEventListener("click", () => {
    activeCat = t.dataset.cat;
    document.querySelectorAll(".cat-tab").forEach((x) => x.classList.toggle("active", x === t));
    renderMenu();
  });
});
document.getElementById("orderMode").addEventListener("change", renderInvoice);
document.getElementById("menuSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderMenu();
});

// Classic Blues Lounge Ambient Music (Web Audio API — zero external dependencies)
let audioCtx = null;
let musicTimer = null;
let isPlaying = false;

function playChord(freqs) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  freqs.forEach((f) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 2.5);
  });
}

function toggleMusic() {
  const navBtn = document.getElementById("musicToggle");
  const navLbl = document.getElementById("musicLabel");
  const barText = document.getElementById("barMusicText");

  if (!isPlaying) {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const progression = [
      [220.0, 277.18, 329.63, 392.0], // A7
      [293.66, 349.23, 440.0, 523.25], // D7
      [220.0, 277.18, 329.63, 392.0], // A7
      [329.63, 415.3, 493.88, 587.33] // E7
    ];
    let step = 0;
    playChord(progression[0]);
    musicTimer = setInterval(() => {
      step = (step + 1) % progression.length;
      playChord(progression[step]);
    }, 2400);
    isPlaying = true;
  } else {
    clearInterval(musicTimer);
    isPlaying = false;
  }

  navBtn.classList.toggle("playing", isPlaying);
  navBtn.setAttribute("aria-pressed", String(isPlaying));
  navLbl.textContent = isPlaying ? translations[lang].music_on : translations[lang].music_off;
  barText.textContent = isPlaying ? translations[lang].bar_stop : translations[lang].bar_play;
}

document.getElementById("musicToggle").addEventListener("click", toggleMusic);
document.getElementById("barMusicBtn").addEventListener("click", toggleMusic);

// Subtle 3D Tilt on Liquid Glass Cards
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1000px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  });
});

// Generate White POS Order Image (PNG on Canvas) & Send to WhatsApp
function generateWhitePosImage(data) {
  const lineH = 26;
  const height = 390 + data.items.length * lineH;
  const canvas = document.createElement("canvas");
  canvas.width = 560;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Crisp White POS Paper Background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header BB Logo & Restaurant Name
  ctx.fillStyle = "#181816";
  ctx.font = "bold 28px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("B | B", 280, 42);
  ctx.fillRect(190, 48, 180, 20);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.fillText("BLUES BROTHERS", 280, 62);

  ctx.fillStyle = "#181816";
  ctx.font = "bold 16px Inter, sans-serif";
  ctx.fillText("Pizzeria Ristorante Blues Brothers", 280, 92);
  ctx.fillStyle = "#555555";
  ctx.font = "13px Inter, sans-serif";
  ctx.fillText("Strada Pietro Acchiardi, 12 · 12020 Roccabruna (CN)", 280, 112);

  // Divider
  ctx.strokeStyle = "#CCCCCC";
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(32, 130);
  ctx.lineTo(528, 130);
  ctx.stroke();
  ctx.setLineDash([]);

  // Invoice ID & Date
  ctx.textAlign = "left";
  ctx.fillStyle = "#181816";
  ctx.font = "bold 14px monospace";
  ctx.fillText(`POS INVOICE #${data.invoiceId}`, 32, 156);
  ctx.textAlign = "right";
  ctx.font = "12px monospace";
  ctx.fillText(new Date().toLocaleString(), 528, 156);

  // Items
  let y = 192;
  ctx.font = "14px monospace";
  data.items.forEach((it) => {
    ctx.textAlign = "left";
    ctx.fillStyle = "#181816";
    ctx.fillText(`${it.qty}x ${it.name}`, 32, y);
    ctx.textAlign = "right";
    ctx.fillText(`EUR ${it.line.toFixed(2)}`, 528, y);
    y += lineH;
  });

  // Totals Divider
  y += 8;
  ctx.strokeStyle = "#CCCCCC";
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(32, y);
  ctx.lineTo(528, y);
  ctx.stroke();
  ctx.setLineDash([]);

  y += 26;
  ctx.font = "14px monospace";
  ctx.textAlign = "left";
  ctx.fillText("Subtotal", 32, y);
  ctx.textAlign = "right";
  ctx.fillText(`EUR ${data.sub.toFixed(2)}`, 528, y);

  y += 24;
  ctx.textAlign = "left";
  ctx.fillText("Delivery", 32, y);
  ctx.textAlign = "right";
  ctx.fillText(data.delCost > 0 ? "EUR 2.50" : "FREE (Pickup)", 528, y);

  y += 30;
  ctx.font = "bold 18px monospace";
  ctx.textAlign = "left";
  ctx.fillText("TOTAL (CASH ON DELIVERY)", 32, y);
  ctx.textAlign = "right";
  ctx.fillText(`EUR ${data.grand.toFixed(2)}`, 528, y);

  // Customer Details
  y += 36;
  ctx.font = "13px Inter, sans-serif";
  ctx.fillStyle = "#333333";
  ctx.textAlign = "left";
  ctx.fillText(`Customer: ${data.name}  |  Phone: ${data.phone}`, 32, y);
  y += 20;
  ctx.fillText(`Address: ${data.addr}`, 32, y);
  if (data.notes) {
    y += 20;
    ctx.fillText(`Notes: ${data.notes}`, 32, y);
  }

  return canvas;
}

// POS Invoice Submission: Generate White POS PNG Image + Open WhatsApp
document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const selected = menuData.filter((m) => (cart[m.id] || 0) > 0);
  if (!selected.length) {
    alert(lang === "it" ? "Seleziona almeno un piatto." : "Please select at least one item.");
    return;
  }

  const mode = document.getElementById("orderMode").value;
  const delCost = mode === "delivery" ? 2.5 : 0;
  let sub = 0;
  const items = selected.map((m) => {
    const qty = cart[m.id];
    const line = qty * m.price;
    sub += line;
    return { qty, name: m[lang].name, line };
  });

  const grand = sub + delCost;
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const addr = document.getElementById("custAddr").value.trim();
  const notes = document.getElementById("custNotes").value.trim();

  // 1. Render White POS Order Image & Download + Copy to Clipboard
  const canvas = generateWhitePosImage({ invoiceId, items, sub, delCost, grand, name, phone, addr, notes });
  canvas.toBlob(async (blob) => {
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `POS-Order-${invoiceId}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      try {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        }
      } catch (_) {
        // Clipboard image write is optional if browser restricts it
      }
    }
  }, "image/png");

  // 2. Open WhatsApp with POS Summary
  const lines = items.map((it) => `${it.qty}x ${it.name} - EUR ${it.line.toFixed(2)}`).join("\n");
  const posReceipt =
    `POS INVOICE #${invoiceId}\n` +
    `Pizzeria Ristorante Blues Brothers\n` +
    `Strada Pietro Acchiardi 12, Roccabruna (CN)\n` +
    `--------------------------------\n` +
    `${lines}\n` +
    `--------------------------------\n` +
    `Subtotal: EUR ${sub.toFixed(2)}\n` +
    `Delivery: ${delCost > 0 ? "EUR 2.50" : "FREE (Pickup)"}\n` +
    `TOTAL: EUR ${grand.toFixed(2)}\n` +
    `Payment: CASH ON DELIVERY\n` +
    `--------------------------------\n` +
    `Customer: ${name}\n` +
    `Phone: ${phone}\n` +
    `Address: ${addr}` +
    (notes ? `\nNotes: ${notes}` : "");

  window.open(`https://wa.me/393899965136?text=${encodeURIComponent(posReceipt)}`, "_blank", "noopener,noreferrer");
});

renderReviews();
setLanguage("en");

// ==========================================
// BB Chat & Fun Mini-Game Bot
// ==========================================
const bbBtn = document.getElementById("bbBotBtn");
const bbPanel = document.getElementById("bbBotPanel");
const bbClose = document.getElementById("bbBotClose");
const bbMsgs = document.getElementById("bbMessages");
const bbForm = document.getElementById("bbForm");
const bbInput = document.getElementById("bbInput");

let bbInitialized = false;
let gameScore = 0;

function addBotMsg(text, buttons = []) {
  const div = document.createElement("div");
  div.className = "bb-msg bot";
  div.textContent = text;
  if (buttons.length) {
    const wrap = document.createElement("div");
    wrap.className = "bb-game-actions";
    buttons.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bb-game-opt";
      btn.textContent = b.label;
      btn.addEventListener("click", b.onClick);
      wrap.appendChild(btn);
    });
    div.appendChild(wrap);
  }
  bbMsgs.appendChild(div);
  bbMsgs.scrollTop = bbMsgs.scrollHeight;
}

function addUserMsg(text) {
  const div = document.createElement("div");
  div.className = "bb-msg user";
  div.textContent = text;
  bbMsgs.appendChild(div);
  bbMsgs.scrollTop = bbMsgs.scrollHeight;
}

function startLuckyDishGame() {
  const pick = menuData[Math.floor(Math.random() * menuData.length)];
  const dish = pick[lang];
  addBotMsg(
    lang === "it"
      ? `Il Forno a Legna BB ti consiglia: ${dish.name} (€${pick.price.toFixed(2)})!\n${dish.desc}`
      : `The BB Wood-Oven Spinner picked: ${dish.name} (€${pick.price.toFixed(2)})!\n${dish.desc}`,
    [
      {
        label: lang === "it" ? `+ Aggiungi ${dish.name}` : `+ Add ${dish.name}`,
        onClick: () => {
          cart[pick.id] = (cart[pick.id] || 0) + 1;
          renderMenu();
          renderInvoice();
          addBotMsg(lang === "it" ? `Aggiunto ${dish.name} al tuo ordine POS!` : `Added ${dish.name} to your POS order!`);
        }
      },
      {
        label: lang === "it" ? "Gira Ancora" : "Spin Again",
        onClick: startLuckyDishGame
      },
      {
        label: lang === "it" ? "Quiz Blues Brothers" : "Trivia Quiz",
        onClick: startTriviaGame
      }
    ]
  );
}

function startTriviaGame() {
  const questions = [
    {
      q: lang === "it" ? "Qual è il prezzo dell'Hamburger Texas?" : "What is the price of Hamburger Texas?",
      opts: ["€4.00", "€5.00", "€7.50"],
      ans: "€5.00"
    },
    {
      q: lang === "it" ? "In quale giorno è chiuso Blues Brothers?" : "Which day is Blues Brothers closed?",
      opts: [lang === "it" ? "Lunedì" : "Monday", lang === "it" ? "Venerdì" : "Friday", lang === "it" ? "Domenica" : "Sunday"],
      ans: lang === "it" ? "Lunedì" : "Monday"
    },
    {
      q: lang === "it" ? "Quale piatto include salsiccia, braciola, pollo e bistecca?" : "Which dish has sausage, pork chop, chicken & steak?",
      opts: ["Pansotti alle Noci", "Grigliata Mista di Carne", "Tomino con Speck"],
      ans: "Grigliata Mista di Carne"
    }
  ];
  const item = questions[Math.floor(Math.random() * questions.length)];
  addBotMsg(
    `BB Trivia (Score: ${gameScore}):\n${item.q}`,
    item.opts.map((opt) => ({
      label: opt,
      onClick: () => {
        if (opt === item.ans) {
          gameScore += 10;
          addBotMsg(lang === "it" ? `Esatto! +10 punti (Totale: ${gameScore}).` : `Correct! +10 pts (Total: ${gameScore}).`, [
            { label: lang === "it" ? "Prossima Domanda" : "Next Question", onClick: startTriviaGame },
            { label: lang === "it" ? "Gira Piatto Fortunato" : "Spin Lucky Dish", onClick: startLuckyDishGame }
          ]);
        } else {
          addBotMsg(lang === "it" ? `Quasi! La risposta giusta era ${item.ans}.` : `Close! The right answer was ${item.ans}.`, [
            { label: lang === "it" ? "Riprova" : "Try Another", onClick: startTriviaGame }
          ]);
        }
      }
    }))
  );
}

function handleBBQuery(raw) {
  const q = raw.toLowerCase();
  if (q.includes("game") || q.includes("play") || q.includes("gioc") || q.includes("quiz") || q.includes("spin")) {
    addBotMsg(
      lang === "it" ? "Benvenuto nel BB Game! Cosa vuoi giocare?" : "Welcome to the BB Game! Choose a mode:",
      [
        { label: lang === "it" ? "Piatto Fortunato" : "Lucky Dish Spinner", onClick: startLuckyDishGame },
        { label: lang === "it" ? "Quiz Ristorante" : "Restaurant Trivia", onClick: startTriviaGame }
      ]
    );
    return;
  }
  if (q.includes("price") || q.includes("pricing") || q.includes("prezz") || q.includes("menu") || q.includes("cost")) {
    addBotMsg(
      lang === "it"
        ? "Prezzi (€10–20 a persona):\n• Pizze a legna: €8.50 – €11.00\n• Hamburger: €4.00 – €7.50\n• Paste: €9.00 – €9.50\n• Carne & Pesce: €8.00 – €20.00\n• Antipasti: €3.50 – €10.00\n• Insalatone & Poke: €6.90 – €7.50\n• Dolci della Casa: €3.50"
        : "Pricing (€10–20 per person):\n• Wood-Baked Pizze: €8.50 – €11.00\n• Hamburger: €4.00 – €7.50\n• Paste: €9.00 – €9.50\n• Carne & Fish: €8.00 – €20.00\n• Antipasti: €3.50 – €10.00\n• Insalate & Poke: €6.90 – €7.50\n• Dolci della Casa: €3.50"
    );
    return;
  }
  if (q.includes("loc") || q.includes("addr") || q.includes("map") || q.includes("hour") || q.includes("open") || q.includes("orari") || q.includes("dove") || q.includes("posizion")) {
    addBotMsg(
      lang === "it"
        ? "Siamo in Strada Pietro Acchiardi, 12, 12020 Roccabruna (CN) — vicino a Piscina, Palestra e Camping Valle Maira.\nOrari: Mar–Dom 11:00–14:00 & 18:00–21:00 (Lunedì Chiuso). Parcheggio gratuito!"
        : "We are at Strada Pietro Acchiardi, 12, 12020 Roccabruna (CN) — near the Pool, Gym & Valle Maira Camping.\nHours: Tue–Sun 11:00–14:00 & 18:00–21:00 (Monday Closed). Free parking!"
    );
    return;
  }
  if (q.includes("order") || q.includes("ordin") || q.includes("deliver") || q.includes("whatsapp") || q.includes("cash")) {
    addBotMsg(
      lang === "it"
        ? "Ordine Rapido: seleziona i piatti (+), inserisci Nome, Telefono e Indirizzo, poi premi 'Invia ordine'. Ricevi l'immagine POS bianca e invii su WhatsApp (+39 389 9965136) con Contanti alla Consegna!"
        : "Quick Order: tap (+) on any dish, enter Name, Phone & Address, then click 'Send order'. It creates your White POS Receipt image and opens WhatsApp (+39 389 9965136) for Cash on Delivery!"
    );
    return;
  }
  addBotMsg(
    lang === "it"
      ? "Ciao! Sono BB, l'assistente di Blues Brothers (4.5★ · 535 recensioni). Chiedimi di Prezzi, Posizione/Orari, Ordini o premi 'Gioca con BB'!"
      : "Hi! I am BB, the Blues Brothers assistant (4.5★ · 535 reviews). Ask me about Pricing, Location/Hours, How to Order, or tap 'Play BB Game'!"
  );
}

bbBtn.addEventListener("click", () => {
  bbPanel.hidden = !bbPanel.hidden;
  if (!bbPanel.hidden && !bbInitialized) {
    bbInitialized = true;
    addBotMsg(
      lang === "it"
        ? "Ciao! Sono BB. Posso aiutarti con menu, prezzi, mappa di Roccabruna o farti giocare al BB Mini-Game!"
        : "Hello! I'm BB. Ask me about our menu, prices, Roccabruna location, or play the BB Mini-Game!"
    );
  }
});

bbClose.addEventListener("click", () => { bbPanel.hidden = true; });

document.querySelectorAll(".bb-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const label = chip.textContent;
    addUserMsg(label);
    handleBBQuery(chip.dataset.q);
  });
});

bbForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const txt = bbInput.value.trim();
  if (!txt) return;
  addUserMsg(txt);
  bbInput.value = "";
  handleBBQuery(txt);
});
