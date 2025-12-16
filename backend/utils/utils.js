import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import path from 'path';

const require = createRequire(import.meta.url);

const fs = require('fs');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


function mergeLists(filePath1, filePath2) {
    try {
        const data1 = JSON.parse(fs.readFileSync(filePath1, 'utf8'));
        const data2 = JSON.parse(fs.readFileSync(filePath2, 'utf8'));

        if (!Array.isArray(data1) || !Array.isArray(data2)) {
            throw new Error('Both JSON files must contain arrays.');
        }

        const mergedData = [...new Set([...data1, ...data2])];

        fs.writeFileSync(filePath1, JSON.stringify(mergedData, null, 2), 'utf8');
        fs.truncateSync(filePath2, 0);
        fs.writeFileSync(filePath2, JSON.stringify([], null, 2), 'utf8');
        console.log('Files merged successfully.');
    } catch (error) {
        console.error('Error merging files:', error.message);
    }
}

mergeLists(
    path.join(__dirname, '../../web/public/data_set/skillsList.json'),
    path.join(__dirname, '../../web/public/data_set/propositionSkillsList.json')
);