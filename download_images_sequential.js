const fs = require('fs');
const https = require('https');
const path = require('path');

const finalProducts = {
    'cat-veg': [
        { name: "Mixed Vegetables" },
        { name: "Vegetable Assortment" },
        { name: "Fresh Potatoes" },
        { name: "Salad Greens" },
        { name: "Broccoli" }
    ],
    'cat-fruit': [
        { name: "Royal Gala Apples" },
        { name: "Fresh Bananas" },
        { name: "Juicy Oranges" },
        { name: "Mixed Berries" },
        { name: "Alphonso Mango" }
    ],
    'cat-dairy': [
        { name: "Pure Cow Milk" },
        { name: "Salted Butter" },
        { name: "Cheddar Cheese" },
        { name: "Greek Yogurt" },
        { name: "Fresh Cream" }
    ],
    'cat-bakery': [
        { name: "Whole Wheat Bread" },
        { name: "Chocolate Truffle Cake" },
        { name: "French Baguette" },
        { name: "Blueberry Muffins" },
        { name: "Butter Croissant" }
    ],
    'cat-bev': [
        { name: "Mineral Water" },
        { name: "Cold Coffee" },
        { name: "Iced Tea" },
        { name: "Fresh Orange Juice" },
        { name: "Fruit Smoothie" }
    ],
    'cat-groc': [
        { name: "Basmati Rice" },
        { name: "Mixed Spices" },
        { name: "Sunflower Oil" },
        { name: "White Sugar" },
        { name: "Wheat Flour" }
    ],
    'cat-house': [
        { name: "Surface Cleaner" },
        { name: "Laundry Detergent" },
        { name: "Liquid Hand Soap" },
        { name: "Toilet Paper" },
        { name: "Dishwashing Sponges" }
    ]
};

const imgDir = path.join(__dirname, 'frontend', 'public', 'images');
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode === 302 || response.statusCode === 301) {
                return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
            }
            if (response.statusCode !== 200) {
                return reject(new Error(`Status: ${response.statusCode}`));
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => reject(err));
        });
    });
}

async function main() {
    let valuesList = [];
    let prodId = 600; 
    
    console.log("Starting sequential highly-realistic image downloads...");
    for (const [catId, items] of Object.entries(finalProducts)) {
        for (const item of items) {
            const name = item.name;
            const slug = name.toLowerCase().replace(/ /g, '-');
            const dest = path.join(imgDir, `${slug}.jpg`);
            
            // Refined prompt for extremely realistic, natural, Flipkart-style product photography
            const prompt = `Highly realistic, natural photography of ${name}, centered product shot for e-commerce, perfectly white background, extremely detailed, professional studio lighting`;
            const encodedPrompt = encodeURIComponent(prompt);
            const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=600&height=600&nologo=true`;
            
            console.log(`Downloading ${name}...`);
            let success = false;
            let retries = 2;
            
            while (!success && retries > 0) {
                try {
                    await downloadImage(url, dest);
                    console.log(`Saved ${slug}.jpg`);
                    success = true;
                } catch (err) {
                    console.error(`Failed to download ${slug}.jpg: ${err.message}. Retries left: ${retries - 1}`);
                    retries--;
                    if (retries > 0) await delay(3000); // wait longer on fail
                }
            }
            
            if (!success) {
                // Generate a colored placeholder block if all retries fail so it's not a broken icon
                console.log(`Fallback for ${slug}.jpg`);
                fs.writeFileSync(dest, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64'));
            }

            const desc = `Premium quality ${name.toLowerCase()} sourced from the best suppliers.`;
            const price = parseFloat((Math.random() * (400 - 20) + 20).toFixed(2));
            const origPrice = parseFloat((price * (1 + Math.random() * 0.4)).toFixed(2));
            const stock = Math.floor(Math.random() * (500 - 50 + 1) + 50);
            const units = ['pack', 'kg', 'piece', 'liter'];
            const unit = units[Math.floor(Math.random() * units.length)];
            const rating = parseFloat((Math.random() * (5 - 4) + 4).toFixed(1));
            const reviewCount = Math.floor(Math.random() * (1000 - 10 + 1) + 10);
            const imgUrl = `/images/${slug}.jpg`;
            const isTrending = Math.random() > 0.5 ? "TRUE" : "FALSE";
            const isOffer = Math.random() > 0.5 ? "TRUE" : "FALSE";
            
            valuesList.push(`('prod-${prodId}', '${catId}', '${name.replace(/'/g, "''")}', '${desc}', ${price}, ${origPrice}, ${stock}, '${unit}', ${rating}, ${reviewCount}, '${imgUrl}', ${isTrending}, ${isOffer})`);
            prodId++;
            
            // Strict 2-second delay between requests to avoid rate limit
            await delay(2000);
        }
    }

    const seedFile = 'database/seed.sql';
    let content = fs.readFileSync(seedFile, 'utf-8');
    const productsInsertPattern = /-- Seed Products\nINSERT INTO products \([^)]+\) VALUES\n[\s\S]*?ON CONFLICT \(id\) DO NOTHING;/m;
    
    const newInserts = `-- Seed Products\nINSERT INTO products (id, category_id, name, description, price, original_price, stock, unit, rating, review_count, image_url, is_trending, is_offer) VALUES`;
    const fullInsertBlock = newInserts + "\n" + valuesList.join(",\n") + "\nON CONFLICT (id) DO NOTHING;";
    
    const newContent = content.replace(productsInsertPattern, fullInsertBlock);
    fs.writeFileSync(seedFile, newContent, 'utf-8');
    console.log("Successfully replaced products in seed.sql with locally downloaded realistic AI images.");
}

main();
