// we want to read a json file in ts
// Read JSON File user.json
//package:fs

import fs from 'fs';

export function getJSONData(pathOfJSONFile: string) {
    const data = fs.readFileSync(pathOfJSONFile, 'utf-8');
    const jsonData = JSON.parse(data);
    return jsonData;
}



