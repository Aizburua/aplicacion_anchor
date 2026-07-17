import fs from 'fs';
import path from 'path';

const distPath = path.join(process.cwd(), 'dist');

// Clean dist
if (fs.existsSync(distPath)) {
  fs.rmSync(distPath, { recursive: true, force: true });
}
fs.mkdirSync(distPath, { recursive: true });

// Copy files and directories
const filesToCopy = fs.readdirSync(process.cwd());

for (const file of filesToCopy) {
  if (file.endsWith('.html')) {
    fs.copyFileSync(path.join(process.cwd(), file), path.join(distPath, file));
  }
}

// Copy public and assets directories if they exist
const dirsToCopy = ['public', 'assets'];
for (const dir of dirsToCopy) {
  const srcDir = path.join(process.cwd(), dir);
  if (fs.existsSync(srcDir) && fs.statSync(srcDir).isDirectory()) {
    copyFolderSync(srcDir, path.join(distPath, dir));
  }
}

// Copy contents of public directly to dist root so routes like /remeros/ work in production without the /public prefix
const publicSrcDir = path.join(process.cwd(), 'public');
if (fs.existsSync(publicSrcDir) && fs.statSync(publicSrcDir).isDirectory()) {
  fs.readdirSync(publicSrcDir).forEach(element => {
    const srcPath = path.join(publicSrcDir, element);
    const destPath = path.join(distPath, element);
    const stat = fs.lstatSync(srcPath);
    if (stat.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    } else if (stat.isDirectory()) {
      copyFolderSync(srcPath, destPath);
    }
  });
}

function copyFolderSync(from, to) {
  fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from).forEach(element => {
    const srcFilePath = path.join(from, element);
    const stat = fs.lstatSync(srcFilePath);
    if (stat.isFile()) {
      const destFilePath = path.join(to, element);
      fs.copyFileSync(srcFilePath, destFilePath);
      
      // Create a lowercase copy of files to handle case-sensitive static production hosting
      const lowerElement = element.toLowerCase();
      if (lowerElement !== element && /\.(jpg|jpeg|png|gif|svg|ico|json|html|css|js)$/.test(lowerElement)) {
        fs.copyFileSync(srcFilePath, path.join(to, lowerElement));
      }
    } else if (stat.isDirectory()) {
      copyFolderSync(srcFilePath, path.join(to, element));
    }
  });
}

console.log('Static build completed successfully!');
