// we want to read a json file in ts
// Read JSON File user.json
//package:fs

import fs from 'fs';

const data = fs.readFileSync("src/Data/users.json", 'utf-8');

console.log(typeof data);



