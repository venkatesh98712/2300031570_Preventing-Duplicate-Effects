const fs = require('fs');
const https = require('https');
const path = require('path');

const prompts = [
    { name: 'milk', prompt: 'A realistic transparent glass bottle filled with fresh white milk, natural milk appearance, subtle condensation droplets on the bottle, realistic reflections and shadows, professional Indian grocery product photography, soft natural lighting, clean light background, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'curd', prompt: 'A realistic bowl/container of fresh thick white curd (Indian yogurt), smooth creamy texture with natural consistency, realistic surface details, professional grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'butter', prompt: 'Fresh creamy yellow butter in a realistic small block, smooth but naturally textured surface, subtle knife marks and realistic highlights, professional grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'cheese', prompt: 'Fresh cheese slices and a small cheese block, realistic pale-yellow color, natural texture and edges, professionally photographed as an Indian grocery product, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'paneer', prompt: 'Fresh white paneer cubes with realistic soft texture, slightly uneven natural edges and subtle moisture, arranged naturally on a clean surface, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'ghee', prompt: 'A realistic transparent glass jar filled with golden-yellow clarified butter (ghee), natural glossy surface and realistic light reflections, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'cream', prompt: 'A realistic bowl of fresh thick white dairy cream with a smooth rich texture, subtle natural folds and highlights, professional grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'buttermilk', prompt: 'A realistic transparent glass filled with fresh white buttermilk, natural slightly creamy liquid texture, subtle condensation on the glass, realistic reflections and shadows, professional Indian grocery product photography, soft natural lighting, clean light background, ultra-photorealistic, high detail, no text, no watermark.' }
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
