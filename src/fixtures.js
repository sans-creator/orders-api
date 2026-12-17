'use strict';
const fs = require('fs');
const path = require('path');
const glob = require('glob');

const DIR = path.join(__dirname, '..', 'fixtures');

// Uses glob's callback form (glob 8.x).
function loadFixtures(dir = DIR) {
  return new Promise((resolve, reject) => {
    glob('*.json', { cwd: dir, absolute: true }, (err, files) => {
      if (err) return reject(err);
      try {
        resolve(files.sort().map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
      } catch (e) {
        reject(e);
      }
    });
  });
}

module.exports = { loadFixtures };
