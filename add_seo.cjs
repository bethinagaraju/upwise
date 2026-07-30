const fs = require('fs');
const path = require('path');

const srcDirs = [
  path.join(__dirname, 'src', 'coursespage'),
  path.join(__dirname, 'src', 'pages')
];

const generalDesc = "UpWise Training, founded by industry expert Ritu Arora, delivers structured, practical, and outcome-based learning solutions specializing in business productivity tools and communication.";

function toTitleCase(str) {
    return str.replace(/([A-Z])/g, ' $1').trim().replace(/Course$/i, '').replace(/Essenstial/i, 'Essential').replace(/Exel/i, 'Excel');
}

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);

  for (const file of files) {
    if (!file.endsWith('.tsx') || file === 'SEO.tsx') continue;

    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Skip if SEO is already imported
    if (content.includes('import SEO') || content.includes('import { SEO }')) {
      console.log(`Skipping ${file}, SEO already imported.`);
      continue;
    }

    // Determine import path
    const depth = dir.split(path.sep).length - path.join(__dirname, 'src').split(path.sep).length;
    const importPath = depth === 1 ? '../components/SEO' : '../../components/SEO'; // simplified

    // Add import after first import
    content = content.replace(/import React[^;]*;/m, `$& \nimport SEO from "${importPath}";`);

    // Course Name
    const pageName = toTitleCase(file.replace('.tsx', ''));
    const title = `${pageName} Training | UpWise Training`;
    
    // Inject SEO component
    const seoTag = `
      <SEO 
        title="${title}" 
        description="${generalDesc}"
        canonicalUrl="https://upwisetraining.com/${file.replace('.tsx', '').toLowerCase()}"
      />`;

    // Find the first return statement of the component
    content = content.replace(/(return\s*\(\s*(?:<div[^>]*>|<React\.Fragment>|<Fragment>|<>))/m, `$1${seoTag}`);

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}

srcDirs.forEach(processDirectory);
console.log('Done!');
