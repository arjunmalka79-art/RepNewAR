async function testFetch() {
    const urls = [
        'http://localhost:3000/models/cube.glb',
        'http://localhost:3000/RepNewAR/models/cube.glb',
        'http://localhost:3000/public/models/cube.glb',
        'http://localhost:4173/models/cube.glb'
    ];

    for (const u of urls) {
        try {
            const res = await fetch(u);
            const contentType = res.headers.get('content-type');
            const buf = await res.arrayBuffer();
            const header = Buffer.from(buf.slice(0, 4)).toString('hex');
            const isHtml = header.startsWith('3c2164') || header.startsWith('3c6874'); // <!d or <ht
            console.log(`URL: ${u}`);
            console.log(`  Status: ${res.status}`);
            console.log(`  Content-Type: ${contentType}`);
            console.log(`  Size: ${buf.byteLength} bytes`);
            console.log(`  Header (hex): ${header}`);
            console.log(`  Is HTML: ${isHtml}`);
            if (isHtml) {
                console.log(`  Snippet: ${Buffer.from(buf.slice(0, 60)).toString('utf-8')}`);
            }
        } catch (e) {
            console.error(`Error fetching ${u}:`, e.message);
        }
    }
}

testFetch();
