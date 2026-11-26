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

function searchDDG(query) {
    return new Promise((resolve, reject) => {
        const req = https.request({
            hostname: 'html.duckduckgo.com',
            path: `/html/?q=${encodeURIComponent(query + " isolated on white background high resolution")}`,
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                // DuckDuckGo HTML might not have direct image links in the basic HTML version without JS
                // Let's just use a proxy for unspash or Wikipedia
                resolve();
            });
        });
        req.end();
    });
}
