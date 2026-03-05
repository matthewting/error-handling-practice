const fs = require('fs');
const path = require('path');

function saveUpload(file, destination) {
  const fullPath = path.join(destination, file.name);
  fs.writeFileSync(fullPath, file.data);
  return fullPath;
}

function deleteUpload(filePath) {
  fs.unlinkSync(filePath);
}

module.exports = { saveUpload, deleteUpload };