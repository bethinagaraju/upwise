const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
    });
}

walkDir('e:/harappa/upwise-/src', function(filePath) {
    if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
        let content = fs.readFileSync(filePath, 'utf-8');
        let modified = content;
        
        // Match src="image.png", src='image.png'
        modified = modified.replace(/src=(['"])([a-zA-Z0-9_\-\.]+?\.(png|jpg|jpeg|svg|webp|gif))\1/g, 'src=$1/$2$1');
        
        // Match image: 'image.png', image: "image.png"
        modified = modified.replace(/image:\s*(['"])([a-zA-Z0-9_\-\.]+?\.(png|jpg|jpeg|svg|webp|gif))\1/g, 'image: $1/$2$1');

        if (content !== modified) {
            fs.writeFileSync(filePath, modified, 'utf-8');
            console.log('Modified:', filePath);
        }
    }
});
