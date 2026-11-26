const fs = require('fs');
const https = require('https');
const path = require('path');

const prompts = [
    { name: 'rice', prompt: 'A realistic pile of high-quality white rice grains in a clean transparent glass bowl, individual grains clearly visible with natural texture and subtle variations, a small amount of uncooked rice beside the bowl, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'wheat', prompt: 'Fresh whole wheat grains displayed naturally in a transparent glass bowl, realistic golden-brown wheat kernels with detailed grain texture, a few wheat grains scattered naturally beside the bowl, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'maida', prompt: 'Fine white refined wheat flour displayed in a realistic clean bowl, smooth powder texture with subtle natural surface details, small amount of flour naturally visible beside the bowl, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'atta', prompt: 'Fresh whole wheat flour with realistic fine powder texture, naturally arranged in a clean bowl with subtle surface details, a few wheat grains placed naturally nearby, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'sugar', prompt: 'Clean white crystalline sugar grains displayed in a transparent glass bowl, individual sugar crystals clearly visible with realistic sparkle and texture, small amount naturally scattered beside the bowl, professional grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'salt', prompt: 'Natural fine white salt crystals displayed in a realistic transparent glass bowl, detailed salt texture with subtle crystalline appearance, small amount naturally scattered beside the bowl, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'toor_dal', prompt: 'Fresh yellow toor dal split pigeon peas displayed naturally in a clean transparent glass bowl, individual split lentils clearly visible with realistic yellow color and texture, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'moong_dal', prompt: 'Fresh yellow split moong dal displayed in a transparent glass bowl, realistic small split lentil shapes, natural yellow color variations and detailed texture, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'chana_dal', prompt: 'Fresh yellow chana dal displayed in a clean transparent glass bowl, realistic round split chickpea pieces with natural golden-yellow color and texture, a few pieces naturally scattered nearby, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' },
    { name: 'urad_dal', prompt: 'Fresh white split urad dal displayed in a transparent glass bowl, realistic small split lentils with natural creamy-white color and authentic texture, a few pieces naturally scattered beside the bowl, professional Indian grocery product photography, soft natural lighting, clean light background, realistic shadows, ultra-photorealistic, high detail, no text, no watermark.' }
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
