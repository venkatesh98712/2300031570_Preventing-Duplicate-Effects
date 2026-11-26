const fs = require('fs');

const categories = {
    'cat-veg': 'vegetables,food',
    'cat-fruit': 'fruits,food',
    'cat-dairy': 'dairy,food',
    'cat-bakery': 'bakery,food',
    'cat-bev': 'beverage,drink',
    'cat-groc': 'grocery,food',
    'cat-house': 'cleaning,household'
};

const main = () => {
    const seedFile = 'database/seed.sql';
    let content = fs.readFileSync(seedFile, 'utf-8');
    
    const lines = content.split('\n');
    
    // To keep track of which lock ID we are on for each category
    const lockCounters = {
        'cat-veg': 1,
        'cat-fruit': 1,
        'cat-dairy': 1,
        'cat-bakery': 1,
        'cat-bev': 1,
        'cat-groc': 1,
        'cat-house': 1
    };
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.includes("('prod-")) {
            const match = line.match(/'(cat-[^']+)'/);
            if (match) {
                const cat = match[1];
                const term = categories[cat] || 'food';
                
                // Get the current lock counter and increment, modulo 5 (so we get exactly 5 distinct images per cat)
                let lock = lockCounters[cat];
                lockCounters[cat] = (lock % 5) + 1;
                
                const newImg = `https://loremflickr.com/600/600/${term}?lock=${lock}`;
                
                // Replace whatever image URL is there right now (could be pollinations, unsplash, etc.)
                // The URL is the second to last string literal before TRUE/FALSE, TRUE/FALSE)
                // Let's just find the http string and replace it.
                line = line.replace(/https:\/\/[^']+/g, newImg);
                lines[i] = line;
            }
        }
    }
    
    fs.writeFileSync(seedFile, lines.join('\n'), 'utf-8');
    console.log("Successfully updated image URLs in seed.sql to use loremflickr with 5 distinct images per category.");
};

main();
