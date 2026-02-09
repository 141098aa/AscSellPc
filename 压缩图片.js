const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 压缩图片的函数
async function compressAndReplaceImage(imagePath) {
  try {
    // 读取图片
    const imageBuffer = await sharp(imagePath)
      .jpeg({quality: 70})
      .png({quality: 70})
      .webp({quality: 70})
      .gif({quality: 70})
      .toBuffer();

    // 覆盖原始图片
    fs.writeFileSync(imagePath, imageBuffer);
    console.log(`已压缩并替换图片：${imagePath}`);
  } catch (error) {
    console.error(`处理图片时出错：${imagePath}`, error);
  }
}

// 遍历目录并处理图片
function processDirectory(directory) {
  fs.readdirSync(directory).forEach((file) => {
    const filePath = path.join(directory, file);
    const stats = fs.statSync(filePath);

    if (stats.isDirectory()) {
      // 如果是目录，则递归处理子目录
      processDirectory(filePath);
    } else if (stats.isFile() && /\.(jpg|jpeg|png|gif|webp)$/i.test(file)) {
      // 如果是图片文件，则进行压缩和替换
      compressAndReplaceImage(filePath);
    }
  });
}

// 开始处理 src/assets 目录
const assetsDirectory = path.join(__dirname, 'src/assets');
processDirectory(assetsDirectory);
