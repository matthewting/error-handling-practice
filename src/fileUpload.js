const fs = require('fs');
const path = require('path');

function saveUpload(file, destination) {
  try {
    const fullPath = path.join(destination, file.name);
    fs.writeFileSync(fullPath, file.data);
    return fullPath;
  } catch (error) {
    // BAD: empty catch block — error completely swallowed
  }
}

function deleteUpload(filePath) {
  try {
    fs.unlinkSync(filePath);
  } catch (error) {
    console.log('whatever');  // BAD: useless error message
  }
}

module.exports = { saveUpload, deleteUpload };