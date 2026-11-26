const fs = require('fs');
const https = require('https');
const path = require('path');

const prompts = [
    { name: 'bread', prompt: 'Fresh sliced white bread loaf with realistic soft texture, golden-brown crust, visible bread pores and natural crumbs, professionally photographed for an online grocery store, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'bun', prompt: 'Fresh soft bakery buns with realistic golden-brown crust, fluffy interior texture, natural surface details and small imperfections, professional bakery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'cake', prompt: 'Fresh decorated birthday cake with realistic sponge texture, creamy frosting, natural decorative details and realistic food texture, professionally photographed in a bakery studio, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'cookies', prompt: 'Fresh golden-brown cookies with realistic baked texture, small chocolate chips, natural cracks and crumbs, professionally photographed for a grocery store, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'biscuits', prompt: 'Fresh assorted crispy biscuits with realistic baked golden-brown texture, natural edges and subtle surface details, professionally photographed as a grocery product, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'sandwich', prompt: 'Fresh vegetable sandwich made with realistic bread, lettuce, tomato, cucumber and cheese layers, natural food textures and realistic ingredients, professionally photographed for an online grocery store, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'pizza', prompt: 'Fresh hot vegetable pizza with realistic baked crust, melted cheese, tomato, capsicum and other natural toppings, realistic cheese texture and toasted edges, professional food photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'cupcake', prompt: 'Fresh bakery cupcake with realistic fluffy sponge, creamy frosting, natural crumbs and detailed texture, professionally photographed as a grocery bakery product, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' }
];

const imgDir = path.join(__dirname, 'frontend', 'public', 'images');

function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, { headers: { 'User-Agent': 'NodeJS/14' } }, (response) => {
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
    for (const item of prompts) {
        const dest = path.join(imgDir, `${item.name}.png`);
        const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(item.prompt)}?width=600&height=600&nologo=true`;
        console.log(`Downloading ${item.name}...`);
        try {
            await downloadImage(url, dest);
            console.log(`Saved ${item.name}.png`);
        } catch (e) {
            console.error(`Failed ${item.name}: ${e.message}`);
        }
    }
}

main();
