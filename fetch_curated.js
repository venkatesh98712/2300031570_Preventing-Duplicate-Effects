const fs = require('fs');

async function searchUnsplash(query) {
    try {
        const response = await fetch(`https://unsplash.com/s/photos/${encodeURIComponent(query)}`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
            }
        });
        const html = await response.text();
        const regex = /images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+/g;
        const matches = html.match(regex) || [];
        const unique = [...new Set(matches)];
        return unique.slice(0, 5).map(id => `https://${id}?w=600&auto=format&fit=crop`);
    } catch (e) {
        return [];
    }
}

async function main() {
    console.log("Fetching curated images from Unsplash...");
    const categoryQueries = {
        'cat-veg': 'fresh vegetables',
        'cat-fruit': 'fresh fruit',
        'cat-dairy': 'milk dairy cheese',
        'cat-bakery': 'fresh bread bakery',
        'cat-bev': 'cold drinks beverages',
        'cat-groc': 'rice grains spices',
        'cat-house': 'cleaning supplies'
    };

    const curatedImages = {};
    for (const [cat, query] of Object.entries(categoryQueries)) {
        let urls = await searchUnsplash(query);
        if (urls.length < 5) {
            console.log(`Failed to fetch enough for ${cat}, using fallbacks`);
            urls = [
                'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop'
            ];
        }
        curatedImages[cat] = urls;
        console.log(`${cat}: got ${urls.length} images`);
    }

    const seedFile = 'database/seed.sql';
    let content = fs.readFileSync(seedFile, 'utf-8');
    const lines = content.split('\n');

    const lockCounters = {
        'cat-veg': 0, 'cat-fruit': 0, 'cat-dairy': 0, 'cat-bakery': 0,
        'cat-bev': 0, 'cat-groc': 0, 'cat-house': 0
    };

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.includes("('prod-")) {
            const match = line.match(/'(cat-[^']+)'/);
            if (match) {
                const cat = match[1];
                const pool = curatedImages[cat];
                let idx = lockCounters[cat];
                lockCounters[cat] = (idx + 1) % 5;
                
                const newImg = pool[idx];
                
                // Replace the loremflickr or other url
                line = line.replace(/https:\/\/[^']+/g, newImg);
                lines[i] = line;
            }
        }
    }

    fs.writeFileSync(seedFile, lines.join('\n'), 'utf-8');
    console.log("Successfully updated image URLs in seed.sql with curated Unsplash photos.");
}

main();
