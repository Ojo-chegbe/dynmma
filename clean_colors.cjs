const fs = require('fs');
const path = require('path');

function processDirectory(dirPath) {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let updated = false;

            // Define replacements
            const replacements = [
                { regex: /text-yellow-300/g, replacement: 'text-green-600' },
                { regex: /text-yellow-400/g, replacement: 'text-green-600' },
                { regex: /text-yellow-500/g, replacement: 'text-green-600' },
                { regex: /bg-yellow-500 text-gray-900/g, replacement: 'bg-green-600 text-white' },
                { regex: /bg-yellow-500 text-white/g, replacement: 'bg-green-600 text-white' },
                { regex: /hover:bg-yellow-400/g, replacement: 'hover:bg-green-700' },
                { regex: /hover:bg-yellow-500/g, replacement: 'hover:bg-green-700' },
                { regex: /hover:bg-yellow-600/g, replacement: 'hover:bg-green-700' },
                { regex: /bg-yellow-50/g, replacement: 'bg-gray-50' },
                { regex: /bg-yellow-600/g, replacement: 'bg-green-600' },
                { regex: /bg-yellow-500/g, replacement: 'bg-green-600' },
                { regex: /transform hover:scale-105/g, replacement: 'hover:-translate-y-1 hover:shadow-lg' },
                { regex: /bg-gradient-to-br from-green-50 to-yellow-50/g, replacement: 'bg-white' },
                { regex: /bg-gradient-to-r from-yellow-500 to-yellow-600/g, replacement: 'bg-gray-900' },
                { regex: /bg-gradient-to-br from-green-500 to-yellow-500/g, replacement: 'bg-gray-100 text-gray-700' },
                { regex: /from-green-600 to-green-800/g, replacement: 'bg-gray-900' }, // This one is tricky, if it's already bg-gray-900 it's fine, but let's just do it
                { regex: /bg-gradient-to-r from-green-600 to-green-800/g, replacement: 'bg-gray-900' }
            ];

            let newContent = content;
            for (const rule of replacements) {
                if (rule.regex.test(newContent)) {
                    newContent = newContent.replace(rule.regex, rule.replacement);
                    updated = true;
                }
            }

            if (updated) {
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

const pagesDir = path.join(__dirname, 'src', 'pages');
processDirectory(pagesDir);
const componentsDir = path.join(__dirname, 'src', 'components');
processDirectory(componentsDir);

console.log('Cleanup complete.');
