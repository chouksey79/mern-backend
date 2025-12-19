const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const cropImage = async (imagePath, outputPath, width = 450, height = 350) => {
  try {
    await sharp(imagePath)
      .resize(width, height, {
        fit: 'cover',
        position: 'center'
      })
      .toFile(outputPath);
    
    // Remove original file after cropping
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
    
    return outputPath;
  } catch (error) {
    console.error('Error cropping image:', error);
    throw error;
  }
};

module.exports = cropImage;

