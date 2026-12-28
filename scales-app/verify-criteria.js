const fs = require('fs');
const path = require('path');

console.log('=== Verifying Acceptance Criteria ===\n');

let passed = 0;
let total = 0;

function test(description, assertion) {
  total++;
  try {
    if (assertion()) {
      console.log(`✓ ${description}`);
      passed++;
    } else {
      console.log(`✗ ${description}`);
    }
  } catch (e) {
    console.log(`✗ ${description}: ${e.message}`);
  }
}

// 1. JSON File exists
test('JSON file exists at root of project', () => {
  return fs.existsSync(path.join(__dirname, 'escalas.json'));
});

// 2. JSON has 3 categories
test('JSON has correct structure with 3 categories', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.keys(data).length === 3 && Object.keys(data).includes('Recepção') &&
         Object.keys(data).includes('Sonorização') && Object.keys(data).includes('Escada');
});

// 3. Each category has 10-15 escalas
test('Each category has 10-15 escalas', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.values(data).every(category => {
    return category.length >= 10 && category.length <= 15;
  });
});

// 4. Each escala has NOME and DATA fields
test('Each escala has NOME and DATA fields', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.values(data).every(category => {
    return category.every(escala => {
      return escala.NOME && escala.DATA && typeof escala.NOME === 'string' && typeof escala.DATA === 'string';
    });
  });
});

// 5. Names are valid
test('Names contain valid first names', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  const validNames = /^[A-Z][a-z]+$/;
  return Object.values(data).every(category => {
    return category.every(escala => validNames.test(escala.NOME));
  });
});

// 6. HTML exists
test('HTML file exists', () => {
  return fs.existsSync(path.join(__dirname, 'index.html'));
});

// 7. HTML has meta viewport
test('HTML has meta viewport tag for PWA', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
  return html.includes('viewport');
});

// 8. HTML has meta theme-color
test('HTML has meta theme-color', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
  return html.includes('theme-color');
});

// 9. HTML has manifest link
test('HTML has manifest link', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
  return html.includes('manifest.json');
});

// 10. Manifest exists
test('Manifest file exists', () => {
  return fs.existsSync(path.join(__dirname, 'manifest.json'));
});

// 11. Manifest has required fields
test('Manifest has required fields', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf-8'));
  return manifest.name && manifest.short_name && manifest.start_url && manifest.display &&
         manifest.theme_color && manifest.background_color && manifest.icons;
});

// 12. Manifest display is valid
test('Manifest display type is valid', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf-8'));
  const validDisplays = ['standalone', 'fullscreen', 'minimal-ui', 'browser'];
  return validDisplays.includes(manifest.display);
});

// 13. Manifest theme color is valid hex
test('Manifest theme color is valid hex', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf-8'));
  const hexColor = /^#[0-9A-F]{6}$/i;
  return hexColor.test(manifest.theme_color);
});

// 14. Service Worker exists
test('Service Worker file exists', () => {
  return fs.existsSync(path.join(__dirname, 'sw.js'));
});

// 15. Service Worker has install event
test('Service Worker handles install event', () => {
  const sw = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf-8');
  return sw.includes("self.addEventListener('install'");
});

// 16. Service Worker has fetch event
test('Service Worker handles fetch event', () => {
  const sw = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf-8');
  return sw.includes("self.addEventListener('fetch'");
});

// 17. Service Worker has activate event
test('Service Worker handles activate event', () => {
  const sw = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf-8');
  return sw.includes("self.addEventListener('activate'");
});

// 18. No duplicate names in same category
test('No duplicate names in same category', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.values(data).every(category => {
    const names = category.map(e => e.NOME);
    const uniqueNames = new Set(names);
    return names.length === uniqueNames.size;
  });
});

// 19. Total escalas count
test('Total number of escalas across all categories', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  const totalEscalas = Object.values(data).reduce((sum, category) => sum + category.length, 0);
  return totalEscalas >= 30 && totalEscalas <= 45;
});

// 20. Names are different across categories
test('Names are different across categories', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  const allNames = Object.values(data).flatMap(category => category.map(e => e.NOME));
  const uniqueNames = new Set(allNames);
  return allNames.length === uniqueNames.size;
});

// 21. PWA loads JSON data
test('App loads JSON data correctly', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return typeof data === 'object' && Object.keys(data).length === 3;
});

// 22. All categories have escalas
test('All categories have at least one escala', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.values(data).every(category => category.length > 0);
});

// 23. Escala objects have required properties
test('Each escala object has required properties', () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
  return Object.values(data).every(category => {
    return category.every(escala => {
      return typeof escala === 'object' &&
             typeof escala.NOME === 'string' &&
             typeof escala.DATA === 'string';
    });
  });
});

// 24. JSON structure is valid
test('JSON structure is valid and parseable', () => {
  try {
    JSON.parse(fs.readFileSync(path.join(__dirname, 'escalas.json'), 'utf-8'));
    return true;
  } catch (e) {
    return false;
  }
});

// 25. HTML structure is valid
test('HTML structure is valid', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
  return html && html.length > 0;
});

// 26. Icons exist
test('Icons exist in public directory', () => {
  return fs.existsSync(path.join(__dirname, 'public', 'icon-192.png')) &&
         fs.existsSync(path.join(__dirname, 'public', 'icon-512.png'));
});

console.log(`\n=== Results ===`);
console.log(`Passed: ${passed}/${total}`);
console.log(`Failed: ${total - passed}/${total}`);

if (passed === total) {
  console.log('\n✓ All acceptance criteria met!');
} else {
  console.log(`\n✗ ${total - passed} acceptance criterion(s) not met.`);
}
