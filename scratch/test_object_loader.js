import { ObjectLoader } from '../src/rendering/ObjectLoader.js';

async function testObjectLoader() {
    console.log('Testing ObjectLoader.load("models/cube.glb")...');
    globalThis.window = {
        location: { href: 'http://localhost:3000/' }
    };

    const loader = new ObjectLoader();
    try {
        const model = await loader.load('models/cube.glb');
        console.log('ObjectLoader.load SUCCESS!');
        console.log('  Model name:', model.name || 'unnamed');
        console.log('  Model children:', model.children.length);
    } catch (err) {
        console.error('ObjectLoader.load FAILED:', err.message);
    }

    console.log('\nTesting ObjectLoader.load with invalid SPA URL ("http://localhost:3000/RepNewAR/models/cube.glb")...');
    try {
        await loader.load('http://localhost:3000/RepNewAR/models/cube.glb');
        console.log('ObjectLoader.load SUCCESS (unexpected!)');
    } catch (err) {
        console.log('ObjectLoader.load EXPECTED FAILURE (HTML validation caught):');
        console.log('  Error:', err.message);
    }
}

testObjectLoader();
