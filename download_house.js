const fs = require('fs');
const https = require('https');
const path = require('path');

const prompts = [
    { name: 'soap', prompt: 'A realistic premium bathing soap bar with clean smooth surface, subtle natural texture, small water droplets, realistic packaging beside the soap, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows and reflections, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'shampoo', prompt: 'A realistic modern shampoo bottle with a simple generic design, realistic plastic packaging, subtle highlights and reflections, closed cap, clean premium appearance, professional household product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'toothpaste', prompt: 'A realistic toothpaste tube with generic premium packaging, realistic plastic texture, closed cap, natural reflections and shadows, professionally photographed as a grocery product, soft natural lighting, clean light background, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'toothbrush', prompt: 'A realistic modern toothbrush with detailed bristles, realistic plastic handle texture, natural shape and proportions, professionally photographed as a household product, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'detergent_powder', prompt: 'A realistic packet/container of laundry detergent powder with generic packaging, a small amount of white detergent powder visible naturally beside the package, realistic packaging texture, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'dishwashing_liquid', prompt: 'A realistic transparent or semi-transparent bottle filled with bright dishwashing liquid, realistic plastic bottle texture, pump/cap, subtle condensation and reflections, professional household product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'floor_cleaner', prompt: 'A realistic generic floor-cleaning liquid bottle with realistic plastic packaging, visible liquid inside, secure cap, subtle reflections and natural shadows, premium household product photography, soft natural lighting, clean light background, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'toilet_cleaner', prompt: 'A realistic toilet-cleaning liquid bottle with ergonomic curved bottle shape and secure cap, realistic plastic texture and liquid appearance, professionally photographed as a household cleaning product, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' },
    { name: 'hand_wash', prompt: 'A realistic hand-wash liquid dispenser bottle with pump, visible liquid inside, realistic transparent/semi-transparent packaging, subtle reflections and natural shadows, clean premium appearance, professional household product photography, soft natural lighting, clean light background, ultra-photorealistic, high detail, no brand logo, no text, no watermark.' }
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
        let success = false;
        while (!success) {
            try {
                await downloadImage(url, dest);
                console.log(`Saved ${item.name}.png`);
                success = true;
            } catch (e) {
                console.error(`Failed ${item.name}: ${e.message}, retrying in 3 seconds...`);
                await new Promise(r => setTimeout(r, 3000));
            }
        }
    }
}

main();
