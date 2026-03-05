const fs = require('fs');

function readConfig() {
  try {
    const data = fs.readFileSync('config.json');
    return JSON.parse(data);
  } catch (e) {
    console.log(e);       // BAD: just logging, not handling
    return null;           // BAD: silent null return
  }
}

module.exports = { readConfig };