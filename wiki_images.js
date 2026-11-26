const fs = require('fs');
const https = require('https');

const finalProducts = {
    'cat-veg': [
        { name: "Mixed Vegetables", query: "Vegetable" },
        { name: "Vegetable Assortment", query: "Farmers market" },
        { name: "Fresh Potatoes", query: "Potato" },
        { name: "Salad Greens", query: "Leaf vegetable" },
        { name: "Broccoli", query: "Broccoli" }
    ],
    'cat-fruit': [
        { name: "Royal Gala Apples", query: "Gala (apple)" },
        { name: "Fresh Bananas", query: "Banana" },
        { name: "Juicy Oranges", query: "Orange (fruit)" },
        { name: "Mixed Berries", query: "Berry" },
        { name: "Alphonso Mango", query: "Alphonso (mango)" }
    ],
    'cat-dairy': [
        { name: "Pure Cow Milk", query: "Milk" },
        { name: "Salted Butter", query: "Butter" },
        { name: "Cheddar Cheese", query: "Cheddar cheese" },
        { name: "Greek Yogurt", query: "Yogurt" },
        { name: "Fresh Cream", query: "Cream" }
    ],
    'cat-bakery': [
        { name: "Whole Wheat Bread", query: "Whole wheat bread" },
        { name: "Chocolate Truffle Cake", query: "Chocolate cake" },
        { name: "French Baguette", query: "Baguette" },
        { name: "Blueberry Muffins", query: "Muffin" },
        { name: "Butter Croissant", query: "Croissant" }
    ],
    'cat-bev': [
        { name: "Mineral Water", query: "Bottled water" },
        { name: "Cold Coffee", query: "Iced coffee" },
        { name: "Iced Tea", query: "Iced tea" },
        { name: "Fresh Orange Juice", query: "Orange juice" },
        { name: "Fruit Smoothie", query: "Smoothie" }
    ],
    'cat-groc': [
        { name: "Basmati Rice", query: "Basmati" },
        { name: "Mixed Spices", query: "Spice" },
        { name: "Sunflower Oil", query: "Sunflower oil" },
        { name: "White Sugar", query: "Sugar" },
        { name: "Wheat Flour", query: "Wheat flour" }
    ],
    'cat-house': [
        { name: "Surface Cleaner", query: "Cleaning agent" },
        { name: "Laundry Detergent", query: "Laundry detergent" },
        { name: "Liquid Hand Soap", query: "Soap" },
        { name: "Toilet Paper", query: "Toilet paper" },
        { name: "Dishwashing Sponges", query: "Sponge (tool)" }
    ]
};

function getWikiImage(query) {
    return new Promise((resolve) => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&pithumbsize=600`;
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const pages = json.query?.pages;
                    if (pages) {
                        const page = Object.values(pages)[0];
                        if (page.thumbnail && page.thumbnail.source) {
                            return resolve(page.thumbnail.source);
                        }
                    }
                } catch (e) {}
                resolve('https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/600px-No_image_available.svg.png');
            });
        }).on('error', () => resolve('https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/600px-No_image_available.svg.png'));
    });
}

async function main() {
    let valuesList = [];
    let prodId = 700; 
    
    console.log("Fetching real Wikipedia product images...");
    for (const [catId, items] of Object.entries(finalProducts)) {
        for (const item of items) {
            const name = item.name;
            const imgUrl = await getWikiImage(item.query);
            console.log(`Got image for ${name}: ${imgUrl}`);

            const desc = `Premium quality ${name.toLowerCase()} sourced from the best suppliers.`;
            const price = parseFloat((Math.random() * (400 - 20) + 20).toFixed(2));
            const origPrice = parseFloat((price * (1 + Math.random() * 0.4)).toFixed(2));
            const stock = Math.floor(Math.random() * (500 - 50 + 1) + 50);
            const units = ['pack', 'kg', 'piece', 'liter'];
            const unit = units[Math.floor(Math.random() * units.length)];
            const rating = parseFloat((Math.random() * (5 - 4) + 4).toFixed(1));
            const reviewCount = Math.floor(Math.random() * (1000 - 10 + 1) + 10);
            const isTrending = Math.random() > 0.5 ? "TRUE" : "FALSE";
            const isOffer = Math.random() > 0.5 ? "TRUE" : "FALSE";
            
            valuesList.push(`('prod-${prodId}', '${catId}', '${name.replace(/'/g, "''")}', '${desc}', ${price}, ${origPrice}, ${stock}, '${unit}', ${rating}, ${reviewCount}, '${imgUrl}', ${isTrending}, ${isOffer})`);
            prodId++;
        }
    }

    const seedFile = 'database/seed.sql';
    let content = fs.readFileSync(seedFile, 'utf-8');
    const productsInsertPattern = /-- Seed Products\nINSERT INTO products \([^)]+\) VALUES\n[\s\S]*?ON CONFLICT \(id\) DO NOTHING;/m;
    
    const newInserts = `-- Seed Products\nINSERT INTO products (id, category_id, name, description, price, original_price, stock, unit, rating, review_count, image_url, is_trending, is_offer) VALUES`;
    const fullInsertBlock = newInserts + "\n" + valuesList.join(",\n") + "\nON CONFLICT (id) DO NOTHING;";
    
    const newContent = content.replace(productsInsertPattern, fullInsertBlock);
    fs.writeFileSync(seedFile, newContent, 'utf-8');
    console.log("Successfully replaced products in seed.sql with REAL Wikipedia images.");
}

main();
