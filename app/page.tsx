import { supabase } from '../lib/supabase';

export const dynamic = 'force-dynamic';

// 1. ترتيب الفئات
const CATEGORY_ORDER = [
  "salade", "entree", "gyoza", "nems", "crousty", "chirachi",
  "suchi rolls", "futomakis", "king rolls", "tartare", "maki",
  "onigiri", "onigirazu", "boule", "plats", "nouilles",
  "poke", "box", "burrito", "burger suchi", "sandwich suchi",
  "sashimi", "boissons froides", "burger", "tacos",
  "sandwich", "gratin", "moelleuse", "crêpe crusty", "gaufre",
  "churros", "poffertjes", "waffle", "donts", "pancake",
  "pastry", "cookie", "gelato", "milkshake", "jus",
  "mojito", "fruit", "fraiches", "chaud", "supplement"
];

// 2. ترتيب الأكلات (قمت باستخراجها من صورك بالترتيب)
const ITEM_ORDER = [
  // السلطات والمقبلات
  "salade de thon", "salade princesse", "salade césar", "salade oeuf dur mimosa", "salade pécheur", "salade macédoine", "salade vitamiene", "salade avocat hilthy", "croquettes de camembert", "salade bubblino",
  "salade thai", "salade crevette",
  "gyoza poulet", "gyoza crevette", "nems poulet", "nems crevette", "algérien", "mexican", "asiatique", "crevette au riz", "saumon avocat",
  // السوشي
  "california roll saumon", "california roll crevette", "california dorade", "california thon", "california chiken",
  "futomaki saumon", "futomaki crevette", "futomaki dorade", "futomaki thon", "futomaki chiken", "king rolls", "tartare thon avocat", "tartare saumon avocat",
  "maki saumon", "maki avocat chesse", "maki dorade", "maki crevette", "maki thon", "onigiri thon", "onigiri crevette", "onigiri saumon", "thon avocat", "crevette avocat",
  // الأطباق الآسيوية والنودلز
  "poulet tempura", "calamar tempura", "crevette tempura", "dorade tempura", "yakitori", "saumon royale", "nouilles poulet", "nouilles crevette", "nouilles saumon",
  "poke saumon", "poke crevette", "poke thon", "box 20", "box 40",
  "burrito poulet avocat", "burrito thon", "burrito crevette", "burrito saumon",
  "burger poulet", "burger thon", "burger crevette", "burger saumon",
  "sandwich sushi poulet", "sandwich sushi thon", "sandwich sushi crevette", "sandwich sushi saumon", "saumon", "dorade", "thon",
  // البرجر والطاكوس والساندويتش
  "cheese burger", "chicken", "américain", "big cheese", "big chicken",
  "tacos poulet", "tacos viande", "tacos kebda", "tacos poulet 3 fromages", "tacos mixte", "tacos gratiné poulet", "tacos viande gratiné",
  "panini classique", "panini 3 fromage", "petit pain poulet", "petit pain viande", "petit pain kebda", "makloub poulet", "makloub viande", "makloub kebda", "makloub mixte",
  // الغراتان والأطباق
  "poutine poulet", "poutine viande", "poutine mixte", "gratin poulet 2 prs", "gratin viande 2 prs", "gratin mixte 2 prs",
  "escalope grillé", "escalope à la normande", "escalope en papillote", "cordon bleu", "faux filet grillé", "dorade grillé", "crevette à la plancha", "crevette à l'ail", "crevette en sauce", "saumon en papillote", "thon en sauce",
  // الكريب والوافل والحلويات
  "crepe fontana", "crepe banane", "crepe amande", "crepe djouzia", "crepe raffaello", "crépe chocolat noir", "crépe nutella", "crépe snikers", "crépe caramel", "crépe bueno", "crépe lotus", "crépe pistachio", "crepe tutti frutti",
  "crêpe fontana", "crêpe choco amande", "crêpe choco raffaello", "crêpe nutella", "crêpe snikers", "crêpe choco pistache", "crêpe tutti frutti", "crêpe choco lotus", "crêpe bueno",
  "choco noisette", "chocolat noir", "amande", "raffaello", "tutti frutti", "nutella", "lotus", "pistachio", "gaufre bueno", "gaufre snikers",
  "8 piéces chocolat noisette", "8 piéces raffaello", "8 piéces amande", "8 piéces bueno", "8 piéces nutella", "8 piéces tutti frutti", "8 piéces 3 choco", "8 piéces lotus", "8 piéces pistachio",
  "choco noissete", "raffaéllo", "3 choco", "8 piéces", "8 piéces amande", "8 piéces raffaéllo", "8 piéces djouzia", "8 piéces bueno", "6 piéces tutti frutti", "12 piéces simple", "12 piéces 3 choco",
  "kinder", "bubblino", "miel", "specoula lotus",
  "créme brulée", "tiramissu", "tiramissu au choix", "san sebastian", "cheesecake", "brownie explosion", "fondant au chocolat",
  "cookie simple", "cookie banane", "cookie fruit", "cookie nutella", "cookie amande", "cookie bueno", "cookie lotus", "cookie pistachio",
  "dame blanche", "affogato", "affogato pistache", "coupe 2 boules", "coupe 3 boules", "banana split", "frutta", "brownie volcano", "assiette de fruit et glace",
  // المشروبات
  "bleuberry cacao", "coconut américain", "thé glacé pétillant", "citron miel pétillant",
  "milkshake nutella", "milkshake nutella banane", "milkshake oreo", "milkshake vanille banane", "milkshake avocat banane", "milkshake lotus", "milkshake kinder", "milkshake marshmello", "milkshake pistache",
  "jus citron", "jus d'orange", "jus banane", "jus fraise", "jus cocktail", "jus fruit rouge", "jus fruit jaune", "jus avocat banane", "jus mangue banane", "jus d'énergie",
  "mojito nature", "mojito vergin", "mojito bleu", "mojito red", "pina colada", "pink lady", "green detox", "passion sunset", "bleu lagoon", "la bora bora",
  "cup fruit chocolat fontana", "cup fruit chocolat blanc", "cup fruit pistachio", "cup bubblino", "assiete de fruits",
  "eau meneral", "ice tea", "ice caramel", "ice moocha", "ice coffé", "frappé caramel", "frappé vanille", "frappé pistache", "granita", "bouteille 1l", "canette",
  "thé infusion", "nespresso", "café capsule", "chocolat chaude", "cappuccino", "café au lait",
  // الإضافات
  "bounty", "kit kat", "chantilly", "banane", "snikers", "mms", "oreo", "pate amande", "bueno", "chocolat", "pate rafaello", "pate pistache", "fruits sec", "pate djoizia", "pate chocolat noir", "fruit rouge"
];

// دالة ترتيب الفئات
function getSortIndex(categoryName: string) {
  const nameLower = categoryName.toLowerCase();
  const index = CATEGORY_ORDER.findIndex(keyword => nameLower.includes(keyword));
  return index === -1 ? 999 : index; 
}

// دالة ترتيب الأطباق
function getItemSortIndex(itemName: string) {
  const nameLower = itemName.toLowerCase().trim();
  const index = ITEM_ORDER.findIndex(keyword => nameLower === keyword || nameLower.includes(keyword));
  return index === -1 ? 999 : index;
}

export default async function Home() {
  // جلب البيانات من Supabase
  const { data: rawCategories } = await supabase.from('categories').select('*');
  const { data: rawMenuItems } = await supabase.from('menu_items').select('*');

  // تطبيق الترتيب الذكي للفئات
  const categories = rawCategories ? rawCategories.sort((a, b) => getSortIndex(a.name) - getSortIndex(b.name)) : [];

  return (
    <main className="min-h-screen bg-[#1a1a1a] p-4 font-sans text-gray-100" dir="auto">
      <div className="max-w-md mx-auto bg-[#242424] rounded-xl shadow-2xl overflow-hidden md:max-w-2xl mt-4 mb-10 border border-[#d4af37]/30">
        <div className="p-6">
          
          {/* قسم الشعار والاسم */}
          <div className="text-center mb-10 mt-4">
            <div className="uppercase tracking-widest text-sm text-[#d4af37] font-semibold mb-2">MENU</div>
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] tracking-widest mb-4 font-serif">
              BUBLINO
            </h1>
            
            <div className="flex justify-center h-1.5 w-32 mx-auto rounded-full overflow-hidden mb-4 shadow-sm">
              <div className="w-1/3 bg-green-600"></div>
              <div className="w-1/3 bg-white"></div>
              <div className="w-1/3 bg-red-600"></div>
            </div>
            
            <p className="text-gray-400 text-sm mt-4">Bienvenue • أهلاً بك</p>
          </div>

          {/* عرض الفئات والأطباق مرتبة */}
          {categories.map((category) => {
            // جلب أطباق هذه الفئة وترتيبها
            const categoryItems = rawMenuItems 
              ? rawMenuItems
                  .filter(item => item.category_id === category.id)
                  .sort((a, b) => getItemSortIndex(a.name) - getItemSortIndex(b.name))
              : [];

            return (
              <div key={category.id} className="mb-10">
                <h2 className="text-2xl font-bold text-[#d4af37] border-b border-[#d4af37]/30 pb-2 mb-4 text-center">
                  {category.name}
                </h2>
                
                <div className="space-y-4">
                  {categoryItems.map(item => (
                    <div key={item.id} className="flex items-center p-4 bg-[#2a2a2a] rounded-lg border border-[#333] hover:border-[#d4af37]/50 transition-colors shadow-sm gap-4">
                      
                      {/* قسم الصورة */}
                      {item.image_url && (
                        <div className="shrink-0">
                          <img 
                            src={item.image_url} 
                            alt={item.name} 
                            className="w-20 h-20 object-cover rounded-full border-2 border-[#d4af37]/50 shadow-md"
                          />
                        </div>
                      )}

                      <div className="text-left flex-1">
                        <h3 className="font-semibold text-lg text-white">{item.name}</h3>
                        {item.description && <p className="text-gray-400 text-xs mt-1 leading-relaxed">{item.description}</p>}
                      </div>
                      
                      <div className="font-bold text-[#1a1a1a] bg-gradient-to-r from-[#d4af37] to-[#e5c158] px-3 py-1 rounded-md text-sm whitespace-nowrap shadow-md shrink-0">
                        {item.price} DA
                      </div>
                    </div>
                  ))}
                  
                  {categoryItems.length === 0 && (
                    <p className="text-sm text-gray-500 italic text-center">Bientôt disponible...</p>
                  )}
                </div>
              </div>
            );
          })}
          
        </div>
      </div>
    </main>
  );
}