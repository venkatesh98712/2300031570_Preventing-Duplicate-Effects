const fs = require('fs');

const finalProducts = {
    'cat-veg': [
        { name: "Mixed Vegetables", kw: "vegetables,food" },
        { name: "Vegetable Assortment", kw: "vegetable,food" },
        { name: "Fresh Potatoes", kw: "potato,food" },
        { name: "Salad Greens", kw: "salad,food" },
        { name: "Broccoli", kw: "broccoli,food" }
    ],
    'cat-fruit': [
        { name: "Royal Gala Apples", kw: "apple,fruit" },
        { name: "Fresh Bananas", kw: "banana,fruit" },
        { name: "Juicy Oranges", kw: "orange,fruit" },
        { name: "Mixed Berries", kw: "berries,fruit" },
        { name: "Alphonso Mango", kw: "mango,fruit" }
    ],
    'cat-dairy': [
        { name: "Pure Cow Milk", kw: "milk,dairy" },
        { name: "Salted Butter", kw: "butter,dairy" },
        { name: "Cheddar Cheese", kw: "cheese,dairy" },
        { name: "Greek Yogurt", kw: "yogurt,dairy" },
        { name: "Fresh Cream", kw: "cream,dairy" }
    ],
    'cat-bakery': [
        { name: "Whole Wheat Bread", kw: "bread,bakery" },
        { name: "Chocolate Truffle Cake", kw: "cake,bakery" },
        { name: "French Baguette", kw: "baguette,bakery" },
        { name: "Blueberry Muffins", kw: "muffin,bakery" },
        { name: "Butter Croissant", kw: "croissant,bakery" }
    ],
    'cat-bev': [
        { name: "Mineral Water", kw: "water,drink" },
        { name: "Cold Coffee", kw: "coffee,drink" },
        { name: "Iced Tea", kw: "tea,drink" },
        { name: "Fresh Orange Juice", kw: "juice,drink" },
        { name: "Fruit Smoothie", kw: "smoothie,drink" }
    ],
    'cat-groc': [
        { name: "Basmati Rice", kw: "rice,food" },
        { name: "Mixed Spices", kw: "spices,food" },
        { name: "Sunflower Oil", kw: "oil,food" },
        { name: "White Sugar", kw: "sugar,food" },
        { name: "Wheat Flour", kw: "flour,food" }
    ],
    'cat-house': [
        { name: "Surface Cleaner", kw: "cleaner,household" },
        { name: "Laundry Detergent", kw: "detergent,laundry" },
        { name: "Liquid Hand Soap", kw: "soap,hands" },
        { name: "Toilet Paper", kw: "toiletpaper,bathroom" },
        { name: "Dishwashing Sponges", kw: "sponge,kitchen" }
    ]
};

async function main() {
    let valuesList = [];
    let prodId = 500; 
    let lockId = 1;
    
    for (const [catId, items] of Object.entries(finalProducts)) {
        for (const item of items) {
            const name = item.name;
            const kw = item.kw;
            
            // Using a unique lock per item guarantees a static, unique image that relates to the specific keyword
            const imgUrl = `https://loremflickr.com/600/600/${kw}?lock=${lockId}`;
            lockId++;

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
    console.log("Successfully replaced products in seed.sql with specific LoremFlickr keyword URLs.");
}

main();
