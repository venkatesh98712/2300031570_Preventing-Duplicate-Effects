const fs = require('fs');

const finalProducts = {
    'cat-veg': [
        { name: "Mixed Vegetables", img: "1566385101042-1a0aa0c1268c" },
        { name: "Vegetable Assortment", img: "1597362925123-77861d3fbac7" },
        { name: "Fresh Potatoes", img: "1518977676601-b53f82aba655" },
        { name: "Salad Greens", img: "1512621776951-a57141f2eefd" },
        { name: "Broccoli", img: "1459411621453-7b03977f4bfc" }
    ],
    'cat-fruit': [
        { name: "Royal Gala Apples", img: "1560806887-1e4cd0b6cbd6" },
        { name: "Fresh Bananas", img: "1528825871115-3581a5387919" },
        { name: "Juicy Oranges", img: "1550258859-0820061e89ce" },
        { name: "Mixed Berries", img: "1519999482648-25049ddd37b1" },
        { name: "Alphonso Mango", img: "1553279768-865429fa0078" }
    ],
    'cat-dairy': [
        { name: "Pure Cow Milk", img: "1550583724-b2692b85b150" },
        { name: "Salted Butter", img: "1600185935626-d62f4b4b2c14" },
        { name: "Cheddar Cheese", img: "1486887396153-fa416526c108" },
        { name: "Greek Yogurt", img: "1571212884175-1033b006a8e6" },
        { name: "Fresh Cream", img: "1505253716362-af1960bf9c37" }
    ],
    'cat-bakery': [
        { name: "Whole Wheat Bread", img: "1509440159596-0249088772ff" },
        { name: "Chocolate Truffle Cake", img: "1578985545062-69928b1d9587" },
        { name: "French Baguette", img: "1550508581-80a56e07662c" },
        { name: "Blueberry Muffins", img: "1590480396016-e818ce1c8d45" },
        { name: "Butter Croissant", img: "1509365465985-25d11c17e812" }
    ],
    'cat-bev': [
        { name: "Mineral Water", img: "1544145945-f90427840b22" },
        { name: "Cold Coffee", img: "1558160074-4d89fa3d062e" },
        { name: "Iced Tea", img: "1571328003758-4e892c974c5d" },
        { name: "Fresh Orange Juice", img: "1613478223719-2ab802602423" },
        { name: "Fruit Smoothie", img: "1527661591475-527312dd65f5" }
    ],
    'cat-groc': [
        { name: "Basmati Rice", img: "1586201375761-83865001e31c" },
        { name: "Mixed Spices", img: "1596040033229-a9821ebd058d" },
        { name: "Sunflower Oil", img: "1512069772995-c26646868dfb" },
        { name: "White Sugar", img: "1608681298811-3094c45a6433" },
        { name: "Wheat Flour", img: "1615486511484-92e172caf4fe" }
    ],
    'cat-house': [
        { name: "Surface Cleaner", img: "1585421514738-01798e348b17" },
        { name: "Laundry Detergent", img: "1583947581924-860bda615f70" },
        { name: "Liquid Hand Soap", img: "1584820927598-c14337227d89" },
        { name: "Toilet Paper", img: "1620916297397-a4a5402a3c6c" },
        { name: "Dishwashing Sponges", img: "1527515637-67c82e756aa3" }
    ]
};

const seedFile = "database/seed.sql";
let content = fs.readFileSync(seedFile, "utf-8");

// Regex to replace the entire INSERT INTO products block
const productsInsertPattern = /-- Seed Products\nINSERT INTO products \([^)]+\) VALUES\n[\s\S]*?ON CONFLICT \(id\) DO NOTHING;/m;

let newInserts = [];
let prodId = 300; // start from 300 to avoid any possible conflicts just in case

newInserts.push(`-- Seed Products\nINSERT INTO products (id, category_id, name, description, price, original_price, stock, unit, rating, review_count, image_url, is_trending, is_offer) VALUES`);

let valuesList = [];

for (const [catId, items] of Object.entries(finalProducts)) {
    for (const item of items) {
        const name = item.name;
        const desc = `Premium quality ${name.toLowerCase()} sourced from the best suppliers.`;
        const price = parseFloat((Math.random() * (400 - 20) + 20).toFixed(2));
        const origPrice = parseFloat((price * (1 + Math.random() * 0.4)).toFixed(2));
        const stock = Math.floor(Math.random() * (500 - 50 + 1) + 50);
        const units = ['pack', 'kg', 'piece', 'liter'];
        const unit = units[Math.floor(Math.random() * units.length)];
        const rating = parseFloat((Math.random() * (5 - 4) + 4).toFixed(1));
        const reviewCount = Math.floor(Math.random() * (1000 - 10 + 1) + 10);
        
        const imgUrl = `https://images.unsplash.com/photo-${item.img}?w=600&auto=format&fit=crop`;
        
        const isTrending = Math.random() > 0.5 ? "TRUE" : "FALSE";
        const isOffer = Math.random() > 0.5 ? "TRUE" : "FALSE";
        
        valuesList.push(`('prod-${prodId}', '${catId}', '${name.replace(/'/g, "''")}', '${desc}', ${price}, ${origPrice}, ${stock}, '${unit}', ${rating}, ${reviewCount}, '${imgUrl}', ${isTrending}, ${isOffer})`);
        prodId++;
    }
}

const allValuesStr = valuesList.join(",\n");
const fullInsertBlock = newInserts[0] + "\n" + allValuesStr + "\nON CONFLICT (id) DO NOTHING;";

const newContent = content.replace(productsInsertPattern, fullInsertBlock);

fs.writeFileSync(seedFile, newContent, "utf-8");
console.log("Successfully replaced products in seed.sql with exactly 35 distinct products and images.");
