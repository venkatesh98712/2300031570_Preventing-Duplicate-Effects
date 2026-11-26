const fs = require('fs');
const https = require('https');
const path = require('path');

const prompts = [
    { name: 'apple_juice', prompt: 'A realistic glass bottle or glass filled with fresh apple juice, natural golden-yellow color, subtle transparency, realistic liquid texture, fresh apple beside the glass, soft condensation, professional grocery beverage photography, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'mango_juice', prompt: 'A realistic glass filled with thick fresh mango juice, natural golden-yellow-orange color, realistic smooth liquid texture, fresh mango beside the glass, subtle condensation, professional Indian grocery beverage photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'coconut_water', prompt: 'A realistic transparent glass filled with fresh coconut water, natural clear/light-white liquid, fresh green coconut beside the glass, subtle condensation and realistic reflections, professional tropical beverage product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' }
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
        while(!success) {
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
