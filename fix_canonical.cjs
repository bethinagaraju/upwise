const fs = require('fs');
const path = require('path');

const appText = fs.readFileSync('src/App.tsx', 'utf8');
const routes = [...appText.matchAll(/<Route path='([^']+)' element=\{<([A-Za-z]+) \/>\} \/>/g)].map(m => ({
  path: m[1], 
  component: m[2]
}));

// Also handle the home route (path="/")
const homeMatch = appText.match(/<Route path="\/" element=\{<([A-Za-z]+) \/>\} \/>/);
if (homeMatch) {
  routes.push({ path: '/', component: homeMatch[1] });
}

const directories = ['src/pages', 'src/coursespage'];

for (const dir of directories) {
  if (!fs.existsSync(dir)) continue;
  
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (!file.endsWith('.tsx')) continue;
    
    const componentName = file.replace('.tsx', '');
    const route = routes.find(r => r.component === componentName);
    
    if (route) {
      const filePath = path.join(dir, file);
      let content = fs.readFileSync(filePath, 'utf8');
      
      const correctUrl = `https://upwisetraining.com${route.path === '/' ? '' : route.path}`;
      
      // Update canonicalUrl inside the <SEO ... /> tag
      const updatedContent = content.replace(/canonicalUrl="https:\/\/upwisetraining\.com[^"]*"/g, `canonicalUrl="${correctUrl}"`);
      
      if (content !== updatedContent) {
        fs.writeFileSync(filePath, updatedContent, 'utf8');
        console.log(`Updated ${file} to ${correctUrl}`);
      }
    }
  }
}
