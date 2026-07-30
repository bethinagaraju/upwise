const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, 'src', 'coursespage');

// Custom mapping for specific important courses to have hand-crafted SEO
const customSEO = {
    'AdvanceExcelCourse.tsx': {
        title: 'Advanced Excel Corporate Training & Workshops | UpWise',
        description: 'Looking for advanced Excel corporate training? UpWise offers expert-led workshops to master PivotTables, macros, data analysis, and advanced formulas for your team.',
        keywords: 'advanced excel corporate training, excel workshops for employees, corporate excel course, data analysis training, upwise training'
    },
    'ExelEssenstial.tsx': {
        title: 'Excel Essentials Corporate Training | UpWise',
        description: 'Empower your team with Excel Essentials Corporate Training. Our expert-led workshops cover basic to intermediate Excel skills, formulas, and data management for professionals.',
        keywords: 'excel essentials corporate training, basic excel workshop, corporate excel training, ms excel corporate course, upwise training'
    },
    'BusinessEtiquetteCourse.tsx': {
        title: 'Corporate Business Etiquette Training & Grooming | UpWise',
        description: 'Elevate your team\'s professionalism with our Corporate Business Etiquette Training. Master workplace communication, virtual meeting manners, and corporate protocols.',
        keywords: 'business etiquette corporate training, corporate grooming workshop, professional etiquette course, workplace professionalism training'
    },
    'AIToolsMicrosoftOfficeCourse.tsx': {
        title: 'AI Tools for Microsoft Office Corporate Training | UpWise',
        description: 'Upskill your workforce with AI Tools for Microsoft Office Corporate Training. Learn to use Copilot and generative AI to boost productivity in Excel, Word, and PowerPoint.',
        keywords: 'ai tools corporate training, microsoft office ai workshop, copilot corporate training, ai for business productivity'
    },
    'PowerBIAdvancedCourse.tsx': {
        title: 'Advanced Power BI Corporate Training & Workshops | UpWise',
        description: 'Transform your business data with Advanced Power BI Corporate Training. Expert workshops on complex DAX, interactive dashboards, and advanced data modeling.',
        keywords: 'advanced power bi corporate training, power bi workshops, corporate data analytics training, upwise training'
    },
    'PowerBIBasicCourse.tsx': {
        title: 'Power BI Basics Corporate Training | UpWise',
        description: 'Start your data journey with Power BI Basics Corporate Training. Hands-on corporate workshops teaching data visualization, reporting, and dashboard creation.',
        keywords: 'power bi basics corporate training, power bi introduction workshop, corporate data visualization course'
    }
};

function toTitleCase(str) {
    let res = str.replace(/([A-Z])/g, ' $1').trim();
    res = res.replace(/Course$/i, '');
    res = res.replace(/Exel/i, 'Excel');
    res = res.replace(/Essenstial/i, 'Essential');
    return res.trim();
}

function processDirectory(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);

    for (const file of files) {
        if (!file.endsWith('.tsx') || file === 'SEO.tsx') continue;

        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');

        // Extract subject for dynamic SEO
        const subject = toTitleCase(file.replace('.tsx', ''));

        let seoData = customSEO[file];
        if (!seoData) {
            seoData = {
                title: `${subject} Corporate Training & Workshop | UpWise`,
                description: `Looking for corporate training in ${subject}? UpWise offers expert-led ${subject} workshops to upskill your team. Master practical skills tailored for the modern corporate workplace.`,
                keywords: `${subject.toLowerCase()} corporate training, corporate ${subject.toLowerCase()} workshop, ${subject.toLowerCase()} course for employees, team upskilling, upwise training`
            };
        }

        const seoTag = `<SEO 
        title="${seoData.title}" 
        description="${seoData.description}"
        keywords="${seoData.keywords}"
        canonicalUrl="https://upwisetraining.com/${file.replace('.tsx', '').toLowerCase()}"
      />`;

        // Replace existing SEO tag if it exists
        if (content.match(/<SEO[\s\S]*?\/>/)) {
            content = content.replace(/<SEO[\s\S]*?\/>/, seoTag);
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated customized SEO for ${file}`);
        } else {
            console.log(`No SEO tag found to replace in ${file}`);
        }
    }
}

processDirectory(coursesDir);
console.log('Finished updating SEO for individual pages.');
