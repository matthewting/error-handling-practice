const fs = require('fs');

function readConfig() {
  const data = fs.readFileSync('config.json');
  return JSON.parse(data);
}

module.exports = { readConfig };