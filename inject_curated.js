const fs = require('fs');

const curatedImages = {
    'cat-veg': [
        '1566385101042-1a0aa0c1268c',
        '1597362925123-77861d3fbac7',
        '1518977676601-b53f82aba655',
        '1512621776951-a57141f2eefd',
        '1459411621453-7b03977f4bfc'
    ],
    'cat-fruit': [
        '1560806887-1e4cd0b6cbd6',
        '1528825871115-3581a5387919',
        '1550258859-0820061e89ce',
        '1519999482648-25049ddd37b1',
        '1553279768-865429fa0078'
    ],
    'cat-dairy': [
        '1550583724-b2692b85b150',
        '1600185935626-d62f4b4b2c14',
        '1486887396153-fa416526c108',
        '1571212884175-1033b006a8e6',
        '1505253716362-af1960bf9c37'
    ],
    'cat-bakery': [
        '1509440159596-0249088772ff',
        '1578985545062-69928b1d9587',
        '1550508581-80a56e07662c',
        '1590480396016-e818ce1c8d45',
        '1509365465985-25d11c17e812'
    ],
    'cat-bev': [
        '1544145945-f90427840b22',
        '1558160074-4d89fa3d062e',
        '1571328003758-4e892c974c5d',
        '1613478223719-2ab802602423',
        '1527661591475-527312dd65f5'
    ],
    'cat-groc': [
        '1586201375761-83865001e31c',
        '1596040033229-a9821ebd058d',
        '1512069772995-c26646868dfb',
        '1608681298811-3094c45a6433',
        '1615486511484-92e172caf4fe'
    ],
    'cat-house': [
        '1585421514738-01798e348b17',
        '1583947581924-860bda615f70',
        '1584820927598-c14337227d89',
        '1620916297397-a4a5402a3c6c',
        '1527515637-67c82e756aa3'
    ]
};

const main = () => {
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
                
                const newImg = `https://images.unsplash.com/photo-${pool[idx]}?w=600&auto=format&fit=crop`;
                
                // Replace any url present before TRUE/FALSE flags at the end
                line = line.replace(/https:\/\/[^']+/g, newImg);
                lines[i] = line;
            }
        }
    }

    fs.writeFileSync(seedFile, lines.join('\n'), 'utf-8');
    console.log("Successfully updated image URLs in seed.sql with 35 curated manual Unsplash photos.");
};

main();
