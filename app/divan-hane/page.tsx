export default async function DivanHaneMenu() {
  const restaurant = {
    name: 'DIVAN HANE',
  };

  const categories = [
    {
      id: 1,
      name: 'ENTRÉES CHAUDES',
      menu_items: [
        { id: 101, name: 'MERCIMEK ÇORBASI', description: 'Soupe de lentilles rouges, veloutée et légèrement épicée.', price: 500 },
        { id: 102, name: 'POTAGE DE LÉGUMES', description: '', price: 700 },
        { id: 103, name: 'SOUPE DE POISSON', description: '', price: 1100 }
      ]
    },
    {
      id: 2,
      name: 'SALADES',
      menu_items: [
        { id: 201, name: 'SEZAR SALATA', description: 'Salade César au poulet grillé, croûtons, parmesan et sauce classique.', price: 1000 },
        { id: 202, name: 'SALADE DE FÉTA', description: '', price: 1200 },
        { id: 203, name: 'SALADE TOMATE MOZZARELLA', description: '', price: 1100 },
        { id: 204, name: 'SALADE BURRATA', description: '', price: 1500 }
      ]
    },
    {
      id: 3,
      name: 'PIZZAS TURQUES',
      menu_items: [
        { id: 301, name: 'LAHMACUN', description: 'Pizza turque fine garnie de viande hachée épicée, tomates et oignons.', price: 600 },
        { id: 302, name: 'KASARLI PIDE', description: 'Pide au fromage kasar fondu, cuit au four.', price: 900 },
        { id: 303, name: 'KARISIK PIDE', description: 'Pide mixte avec viandes, légumes et fromage.', price: 1200 }
      ]
    },
    {
      id: 4,
      name: 'PASTA',
      menu_items: [
        { id: 401, name: 'PASTA BOLOGNAISE', description: 'Sauce tomate maison, viande hachée et parmesan.\n* Penne\n* Spaghetti\n* Tagliatelle', price: 1100 },
        { id: 402, name: 'PASTA POMODORO', description: 'Sauce tomate fraîche, basilic et parmesan.\n* Penne\n* Spaghetti\n* Tagliatelle', price: 900 },
        { id: 403, name: 'PASTA CREMA', description: 'Sauce crème, champignons et parmesan.\n* Penne\n* Spaghetti\n* Tagliatelle', price: 1000 },
        { id: 404, name: 'PASTA FRUTTI DI MARE', description: 'Mélange de fruits de mer, sauce tomate à l\'ail, persil frais et huile d\'olive.\n* Penne\n* Spaghetti\n* Tagliatelle', price: 1800 }
      ]
    },
    {
      id: 5,
      name: 'PETIT-DÉJEUNER',
      menu_items: [
        { id: 501, name: 'SERPME KAHVALTI', description: 'Petit déjeuner turc pour deux, avec fromages, olives, confitures, œufs, légumes, pâtisseries et thé.', price: 2200 },
        { id: 502, name: 'KAHVALTI TABAGI', description: 'Assiette individuelle du petit déjeuner turc, complète et équilibrée.', price: 1200 }
      ]
    },
    {
      id: 6,
      name: 'VIANDES GRILLÉES',
      menu_items: [
        { id: 601, name: 'FILET DE BŒUF', description: '', price: 3500 },
        { id: 602, name: 'STEAK DE BŒUF', description: '', price: 2300 },
        { id: 603, name: 'ANTRIKOT IZGARA', description: 'Entrecôte de bœuf grillée à la braise.', price: 1800 },
        { id: 604, name: 'ET DÖNER PILAV ÜSTÜ', description: 'Viande döner servie sur un lit de riz pilaf parfumé.', price: 2250 },
        { id: 605, name: 'ISKENDER', description: 'Döner sur pain pita avec sauce tomate, beurre fondu et yaourt.', price: 2250 },
        { id: 606, name: 'ET PIRZOLA MANGAL', description: 'Côtes d\'agneau grillées, marinées et cuites au charbon.', price: 2800 },
        { id: 607, name: 'TERBIYELI KUZU SIS', description: 'Brochettes d\'agneau marinées et grillées.', price: 2000 }
      ]
    },
    {
      id: 7,
      name: 'SAUCES',
      menu_items: [
        { id: 701, name: 'SAUCE POIVRE', description: '', price: 600 },
        { id: 702, name: 'SAUCE BORDELAISE', description: '', price: 600 },
        { id: 703, name: 'SAUCE PIQUANTE', description: '', price: 600 },
        { id: 704, name: 'SAUCE ROQUEFORT', description: '', price: 800 },
        { id: 705, name: 'SAUCE CHAMPIGNONS', description: '', price: 600 }
      ]
    },
    {
      id: 8,
      name: 'PLATS DE POULET',
      menu_items: [
        { id: 801, name: 'TAVUK SIS', description: 'Brochettes de poulet marinées, tendres et juteuses.', price: 1200 },
        { id: 802, name: 'PIRZOLA TAVUK', description: 'Côtelettes de poulet désossées et grillées.', price: 1500 },
        { id: 803, name: 'KANAT TAVUK', description: 'Ailes de poulet grillées et épicées.', price: 1000 },
        { id: 804, name: 'SUPRÊME DE POULET À LA CRÈME', description: 'Suprême de poulet tendre servi avec une sauce à la crème délicate.', price: 1200 },
        { id: 805, name: 'POULET SAUCE FORESTIÈRE', description: 'Poulet grillé accompagné de champignons et sauce forestière.', price: 1500 },
        { id: 806, name: 'POULET AUX AGRUMES', description: 'Poulet savoureux mariné aux agrumes frais.', price: 2100 },
        { id: 807, name: 'POULET SAUCE TOMATE', description: 'Poulet tendre dans une sauce tomate maison.', price: 1000 },
        { id: 808, name: 'POULET GRATINÉ', description: 'Poulet gratiné avec sauce Mornay et fromage fondant.', price: 2100 },
        { id: 809, name: 'POULET PANÉ', description: 'Filet de poulet tendre enrobé d\'une chapelure croustillante et dorée.', price: 1200 },
        { id: 810, name: 'IZGARA TAVUK BUTU', description: 'Cuisse de poulet grillée', price: 1200 },
        { id: 811, name: 'TAVUK KEBAP SANDVIÇ', description: 'Sandwich Kabab Poulet', price: 400 }
      ]
    },
    {
      id: 9,
      name: 'KEBABS',
      menu_items: [
        { id: 901, name: 'ADANA KEBAB', description: 'Kebab épicé d\'Adana à base de viande hachée grillée.', price: 2200 },
        { id: 902, name: 'BABAGANNUÇ', description: 'Kebab servi sur purée d\'aubergines fumées\n(baba ghanoush).', price: 2000 },
        { id: 903, name: 'BEYTI KEBAP', description: 'Kebab roulé dans lavash avec sauce tomate et yaourt.', price: 1800 },
        { id: 904, name: 'KARIŞIK KEBAP', description: 'Kebab d\'aubergine et de viande en brochette.', price: 1500 },
        { id: 905, name: 'KEBAB TURK POULET', description: '', price: 1000 }
      ]
    },
    {
      id: 10,
      name: 'POISSONS & FRUITS DE MER',
      menu_items: [
        { id: 1001, name: 'FILET DE POISSON', description: '', price: 2200 },
        { id: 1002, name: 'POISSON MEUNIÈRE', description: '', price: 2300 },
        { id: 1003, name: 'POISSON BEURRE BLANC', description: '', price: 2400 },
        { id: 1004, name: 'POISSON BEURRE MONTÉ', description: '', price: 2400 },
        { id: 1005, name: 'ASSIETTE FRUITS DE MER', description: '', price: 3200 }
      ]
    },
    {
      id: 11,
      name: 'PLATS TRADITIONNELS',
      menu_items: [
        { id: 1101, name: 'SAC TAVA', description: 'Viande et légumes sautés dans une poêle en fonte.', price: 2500 },
        { id: 1102, name: 'ÇÖMLEK GÜVEÇ', description: 'Ragoût de viande et légumes mijoté dans une cocotte en terre.', price: 1900 },
        { id: 1103, name: 'TAVUK TAVA', description: 'Poêlée de poulet mijotée aux légumes.', price: 1200 }
      ]
    },
    {
      id: 12,
      name: 'PLATS SPÉCIAUX',
      menu_items: [
        { id: 1201, name: 'KARISIK VALI KEBAP', description: 'Mélange royal de kebabs d\'agneau, poulet et bœuf, avec légumes grillés et riz pilaf.', price: 5800 },
        { id: 1202, name: 'INCIK FIRIN TAVA', description: 'Jarret d\'agneau mijoté au four avec légumes.', price: 5800 },
        { id: 1203, name: 'ET DÖNER DÜRÜM', description: 'Döner roulé dans lavash avec crudités.', price: 1000 },
        { id: 1204, name: 'TAVUK DÜRÜM', description: 'Wrap de poulet grillé, crudités et sauce dans lavash.', price: 600 }
      ]
    },
    {
      id: 13,
      name: 'CRÊPES',
      menu_items: [
        { id: 1301, name: 'CRÊPE ANKARA', description: 'Crêpe simple au Nutella.', price: 450 },
        { id: 1302, name: 'CRÊPE ISTANBUL', description: 'Crêpe au chocolat et bananes fraîches.', price: 500 },
        { id: 1303, name: 'CRÊPE DUBAI', description: 'Crêpe kunafa avec pistaches et Nutella.', price: 600 },
        { id: 1304, name: 'CRÊPE DIVAN HANE', description: 'Crêpe signature de la maison avec garniture spéciale.', price: 700 }
      ]
    },
    {
      id: 14,
      name: 'SMOOTHIES',
      menu_items: [
        { id: 1401, name: 'SMOOTHIE BANANE', description: 'Smoothie crémeux à la banane et lait d\'amande.', price: 500 },
        { id: 1402, name: 'SMOOTHIE FRAISE', description: 'Smoothie rafraîchissant aux fraises fraîches.', price: 450 },
        { id: 1403, name: 'SMOOTHIE PÊCHE', description: 'Smoothie doux à la pêche et vanille.', price: 450 },
        { id: 1404, name: 'SMOOTHIE DIVAN HANE', description: 'Smoothie signature (grenadine et fruits de la passion).', price: 550 }
      ]
    },
    {
      id: 15,
      name: 'PANCAKES',
      menu_items: [
        { id: 1501, name: 'PANCAKE CHOCOLAT', description: 'Pancakes au chocolat avec sauce chocolat chaude.', price: 450 },
        { id: 1502, name: 'PANCAKE BANANE', description: 'Pancakes aux bananes avec sirop d\'érable.', price: 500 },
        { id: 1503, name: 'PANCAKE DIVAN HANE', description: 'Pancakes signature de la maison avec garniture spéciale.', price: 700 }
      ]
    },
    {
      id: 16,
      name: 'CHEESECAKES',
      menu_items: [
        { id: 1601, name: 'CHEESECAKE CHOCOLAT', description: 'Cheesecake crémeux au chocolat noir, base biscuit.', price: 400 },
        { id: 1602, name: 'CHEESECAKE FRAISE', description: 'Cheesecake à la fraise fraîche avec coulis de fraises.', price: 400 },
        { id: 1603, name: 'CHEESECAKE FRUITS ROUGES', description: 'Cheesecake aux fruits rouges (framboises, myrtilles, fraises).', price: 400 },
        { id: 1604, name: 'CHEESECAKE PISTACHE', description: 'Cheesecake à la pistache avec éclats de pistaches torréfiées.', price: 550 },
        { id: 1605, name: 'CHEESECAKE LOTUS', description: 'Cheesecake au spéculoos Lotus avec caramel.', price: 550 }
      ]
    },
    {
      id: 17,
      name: 'DESSERTS TRADITIONNELS',
      menu_items: [
        { id: 1701, name: 'BAKLAVA', description: 'Pâtisserie à la pâte filo, pistaches et sirop.', price: 600 },
        { id: 1702, name: 'KÜNEFE', description: 'Dessert chaud au fromage et cheveux d\'ange, nappé de sirop.', price: 700 }
      ]
    },
    {
      id: 18,
      name: 'FONDANTS',
      menu_items: [
        { id: 1801, name: 'FONDANT CHOCOLAT SIMPLE', description: 'Fondant au chocolat noir, cœur coulant et moelleux.', price: 450 },
        { id: 1802, name: 'FONDANT FRUIT', description: 'Fondant aux fruits de saison avec cœur fruité.', price: 550 },
        { id: 1803, name: 'FONDANT DIVAN HANE', description: 'Fondant signature de la maison, recette secrète.', price: 650 },
        { id: 1804, name: 'FONDANT FRAISE', description: '', price: 600 },
        { id: 1805, name: 'FONDANT PISTACHE', description: '', price: 600 }
      ]
    },
    {
      id: 19,
      name: 'TRILEÇE',
      menu_items: [
        { id: 1901, name: 'TRILEÇE CARAMEL', description: '', price: 500 },
        { id: 1902, name: 'TRILEÇE CHOCOLAT', description: '', price: 500 },
        { id: 1903, name: 'TRILEÇE BUENO', description: '', price: 500 },
        { id: 1904, name: 'TRILEÇE LOTUS', description: '', price: 600 },
        { id: 1905, name: 'TRILEÇE PISTACHE', description: '', price: 600 },
        { id: 1906, name: 'TIRAMISU CLASSIQUE', description: '', price: 450 }
      ]
    },
    {
      id: 20,
      name: 'BROWNIES',
      menu_items: [
        { id: 2001, name: 'BROWKIES', description: '', price: 600 },
        { id: 2002, name: 'BROWNIE CHOCOLAT', description: '', price: 450 },
        { id: 2003, name: 'BROWNIE FRAISE', description: '', price: 500 }
      ]
    },
    {
      id: 21,
      name: 'CHEESECAKE SANSEBASTIAN',
      menu_items: [
        { id: 2101, name: 'SANSEBASTIAN CHOCOLAT', description: '', price: 550 },
        { id: 2102, name: 'SANSEBASTIAN PISTACHE', description: '', price: 650 },
        { id: 2103, name: 'SANSEBASTIAN LOTUS', description: '', price: 650 }
      ]
    },
    {
      id: 22,
      name: 'COOKIES',
      menu_items: [
        { id: 2201, name: 'COOKIES AUX CHOCOLAT', description: '', price: 500 }
      ]
    },
    {
      id: 23,
      name: 'MILKSHAKES',
      menu_items: [
        { id: 2301, name: 'MILKSHAKE NUTELLA', description: 'Milkshake crémeux au Nutella et noisettes.', price: 450 },
        { id: 2302, name: 'MILKSHAKE BANANE', description: 'Milkshake à la banane fraîche et vanille.', price: 500 },
        { id: 2303, name: 'MILKSHAKE FRAISE', description: 'Milkshake aux fraises fraîches et crème.', price: 450 },
        { id: 2304, name: 'MILKSHAKE PISTACHE', description: 'Milkshake à la pistache et amandes.', price: 550 },
        { id: 2305, name: 'MILKSHAKE LOTUS', description: 'Milkshake au spéculoos Lotus et caramel.', price: 550 },
        { id: 2306, name: 'MILKSHAKE DIVAN HANE', description: 'Milkshake signature (noix de coco et ananas).', price: 600 }
      ]
    },
    {
      id: 24,
      name: 'COCKTAILS ISTANBUL',
      menu_items: [
        { id: 2401, name: 'COCKTAIL ISTANBUL', description: 'Cocktail signature (banane et fraise).', price: 500 },
        { id: 2402, name: 'COCKTAIL ANKARA', description: 'Cocktail rafraîchissant (citron et menthe).', price: 500 },
        { id: 2403, name: 'COCKTAIL SAISON', description: 'Cocktail aux fruits de saison.', price: 500 },
        { id: 2404, name: 'COCKTAIL ANTALYA', description: 'Cocktail fruité (citron, orange et grenadine).', price: 400 },
        { id: 2405, name: 'COCKTAIL ADANA', description: 'Cocktail crémeux (banane et lait).', price: 400 },
        { id: 2406, name: 'JUS D\'ORANGE', description: '', price: 400 },
        { id: 2407, name: 'JUS FRAISE', description: '', price: 450 },
        { id: 2408, name: 'JUS BANANE', description: '', price: 400 }
      ]
    },
    {
      id: 25,
      name: 'BOISSONS CHAUDES',
      menu_items: [
        { id: 2501, name: 'CAPPUCCINO', description: 'Cappuccino italien avec mousse de lait crémeuse.', price: 300 },
        { id: 2502, name: 'CHOCOLAT CHAUD', description: 'Chocolat chaud crémeux et onctueux.', price: 350 },
        { id: 2503, name: 'MACCHIATO CARAMEL', description: 'Macchiato avec sirop de caramel.', price: 400 },
        { id: 2504, name: 'MACCHIATO VANILLE', description: 'Macchiato avec sirop de vanille.', price: 400 },
        { id: 2505, name: 'CAFÉ AU LAIT', description: 'Café au lait traditionnel français.', price: 250 },
        { id: 2506, name: 'CAFÉ TURC', description: 'Café turc traditionnel préparé au cezve.', price: 500 },
        { id: 2507, name: 'CAFÉ KURD FRUITS SECS', description: 'Café kurde aux fruits secs et épices.', price: 500 },
        { id: 2508, name: 'CAFÉ CAPS', description: 'Café en capsules, variété au choix.', price: 200 },
        { id: 2509, name: 'THÉ TURC', description: 'Thé turc traditionnel servi dans un verre.', price: 150 }
      ]
    },
    {
      id: 26,
      name: 'MIXOLOGIE',
      menu_items: [
        { id: 2601, name: "FLEUR D'AMOUR", description: '', price: 500 },
        { id: 2602, name: 'PINACOLADA', description: '', price: 500 },
        { id: 2603, name: 'PINK LADY', description: '', price: 500 },
        { id: 2604, name: 'SUNRISE MOKTAIL', description: '', price: 500 },
        { id: 2605, name: 'BLEU HAWAÏ', description: '', price: 500 },
        { id: 2606, name: 'CHERRY PINACOLADA', description: '', price: 600 }
      ]
    },
    {
      id: 27,
      name: 'MOJITO',
      menu_items: [
        { id: 2701, name: 'MOJITO VIRGIN', description: '', price: 400 },
        { id: 2702, name: 'MOJITO RED', description: '', price: 450 },
        { id: 2703, name: 'MOJITO PÊCHE', description: '', price: 450 },
        { id: 2704, name: 'MOJITO ANANAS', description: '', price: 500 },
        { id: 2705, name: 'MOJITO BLUE', description: '', price: 450 },
        { id: 2706, name: 'ICE COFFE', description: '', price: 350 }
      ]
    },
    {
      id: 28,
      name: 'LES BOISSONS GAZEUSES',
      menu_items: [
        { id: 2801, name: 'CANETTE', description: '', price: 150 },
        { id: 2802, name: '1 LITRE', description: '', price: 200 },
        { id: 2803, name: 'EAU GAZEUSE', description: '0,5 Litres', price: 100 }
      ]
    },
    {
      id: 29,
      name: 'EAU MINÉRALE',
      menu_items: [
        { id: 2901, name: '1 LITRE', description: '', price: 100 },
        { id: 2902, name: '0,5 LITRES', description: '', price: 50 }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-[#0F0C08] font-serif text-[#E8DCC4] pb-20 selection:bg-[#D4AF37] selection:text-[#0F0C08] relative overflow-hidden">
      
      {/* خلفية بنقوش خافتة جداً لإعطاء طابع عثماني غامض */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
      
      {/* تدرج لوني أسود/ذهبي في الخلفية */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#17110C]/90 via-[#0F0C08]/95 to-[#080604]/95 pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-8 pt-20">
        
        {/* الرأس (Header) - شعار ذهبي فاخر */}
        <header className="text-center mb-24 flex flex-col items-center">
          <div className="w-24 h-24 border border-[#D4AF37]/50 rounded-full flex items-center justify-center p-2 mb-8 shadow-[0_0_40px_rgba(212,175,55,0.08)] bg-[#0F0C08]">
             <div className="w-full h-full border border-[#D4AF37]/30 rounded-full flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.5 8.5L20 10L14.5 13.5L16 20L12 16L8 20L9.5 13.5L4 10L10.5 8.5L12 2Z" fill="#D4AF37"/>
                  <circle cx="12" cy="12" r="3" fill="#0F0C08"/>
                  <circle cx="12" cy="12" r="1.5" fill="#D4AF37"/>
                </svg>
             </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-6 drop-shadow-md">
            {restaurant.name}
          </h1>
          <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent mb-5"></div>
          <p className="text-[#A89F91] tracking-[0.3em] uppercase text-xs md:text-sm">
            L'Art de la Gastronomie Turque
          </p>
        </header>

        {/* محتوى القائمة */}
        <div className="space-y-28">
          {categories.map((cat) => (
            <section key={cat.id} className="relative">
              
              {/* عنوان الفئة */}
              <div className="text-center mb-14">
                <h2 className="text-2xl md:text-3xl font-light text-[#D4AF37] tracking-[0.2em] uppercase mb-4">
                  {cat.name}
                </h2>
                <div className="flex items-center justify-center gap-3 opacity-60">
                  <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
                  <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/20"></div>
                  <div className="w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
                </div>
              </div>

              {/* الأطباق بنمط قائمة المطاعم الكلاسيكية الفاخرة */}
              <div className="grid gap-10">
                {cat.menu_items.map((item) => (
                  <div key={item.id} className="group flex flex-col">
                    <div className="flex items-end justify-between gap-4 mb-2">
                      <h3 className="text-base md:text-lg font-medium text-[#E8DCC4] tracking-widest uppercase transition-colors duration-500 group-hover:text-[#D4AF37]">
                        {item.name}
                      </h3>
                      {/* نقاط التوصيل بين الاسم والسعر */}
                      <div className="flex-grow border-b border-dotted border-[#D4AF37]/20 relative -top-2 transition-all duration-500 group-hover:border-[#D4AF37]/50 mx-2"></div>
                      <span className="text-lg md:text-xl font-bold text-[#D4AF37] whitespace-nowrap">
                        {item.price} <span className="text-sm font-normal text-[#A89F91]">DA</span>
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-sm text-[#8C8374] leading-relaxed whitespace-pre-line italic pr-12 md:pr-24">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* التذييل والعبارة الختامية التركية */}
        <footer className="mt-36 pt-16 pb-10 text-center border-t border-[#D4AF37]/10">
          <svg className="w-6 h-6 mx-auto text-[#D4AF37] mb-8 opacity-60" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 1.5L13.5 10.5L22.5 12L13.5 13.5L12 22.5L10.5 13.5L1.5 12L10.5 10.5L12 1.5Z"/>
          </svg>
          
          <h3 className="text-xl md:text-2xl text-[#D4AF37] mb-6 leading-relaxed font-serif italic font-light tracking-wide px-4">
            "Saraylara layık eşsiz lezzetlerle... Afiyet olsun."
          </h3>
          
          <p className="text-[#4A4237] text-[10px] md:text-xs tracking-[0.2em] uppercase mt-16">
            © 2026 Divan Hane. All rights reserved.
          </p>
        </footer>

      </div>
    </main>
  );
}