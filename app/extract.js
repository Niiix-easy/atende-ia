const fs = require('fs');
const { createExtractorFromFile } = require('node-unrar-js');

async function extractRar(file, dest) {
    try {
        if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
        const extractor = await createExtractorFromFile({
            filepath: file,
            targetPath: dest
        });
        const extracted = extractor.extract();
        const files = [...extracted.files];
        console.log(`Extracted files from ${file}`);
    } catch (err) {
        console.error(`Error extracting ${file}:`, err);
    }
}

async function run() {
    await extractRar('../chatbot.rar', '../chatbot');
    await extractRar('../codatendechat-mainatualizado.rar', '../codatendechat');
}
run();
