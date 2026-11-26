const fs = require('fs');
const https = require('https');

const categories = {
    'cat-veg': 'vegetables',
    'cat-fruit': 'fruits',
    'cat-dairy': 'dairy',
    'cat-bakery': 'bakery',
    'cat-bev': 'beverages',
    'cat-groc': 'groceries',
    'cat-house': 'cleaning'
};

const fetchImages = (searchTerm) => {
    return new Promise((resolve, reject) => {
        const url = `https://unsplash.com/s/photos/${searchTerm}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const regex = /images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+/g;
                const matches = data.match(regex) || [];
                const uniqueIds = [...new Set(matches)];
                resolve(uniqueIds.map(id => `https://${id}?w=600&auto=format&fit=crop`));
            });
        }).on('error', err => reject(err));
    });
};

const main = async () => {
    const seedFile = 'database/seed.sql';
    let content = fs.readFileSync(seedFile, 'utf-8');
    
    // We want to find the pollinations URLs and replace them.
    // They look like: https://image.pollinations.ai/prompt/...nologo=true
    
    const lines = content.split('\n');
    let currentCat = null;
    let imgPool = [];
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.includes("('prod-")) {
            // Find category
            const match = line.match(/'(cat-[^']+)'/);
            if (match) {
                const cat = match[1];
                if (cat !== currentCat) {
                    currentCat = cat;
                    const term = categories[cat] || 'food';
                    console.log(`Fetching images for ${cat} using term: ${term}`);
                    imgPool = await fetchImages(term);
                    if (imgPool.length === 0) {
                        imgPool = ["https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop"];
                    }
                }
                
                // Pop an image from the pool, if empty, recycle
                let newImg = imgPool.shift();
                if (!newImg) {
                    imgPool = await fetchImages(categories[currentCat] || 'food');
                    newImg = imgPool.shift() || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop";
                }
                // Push it back to recycle if needed
                imgPool.push(newImg);
                
                // Replace the pollinations URL with the new Unsplash URL
                line = line.replace(/https:\/\/image\.pollinations\.ai\/prompt\/[^']+/g, newImg);
                lines[i] = line;
            }
        }
    }
    
    fs.writeFileSync(seedFile, lines.join('\n'), 'utf-8');
    console.log("Successfully updated image URLs in seed.sql");
};

main();
