const fs = require('fs');
const path = require('path');

describe('Escalas Abençoadas PWA', () => {
  const escalasPath = path.join(__dirname, '../escalas.json');
  const indexHtmlPath = path.join(__dirname, '../index.html');

  describe('1. JSON File Structure', () => {
    test('JSON file exists at root of project', () => {
      expect(fs.existsSync(escalasPath)).toBe(true);
    });

    test('JSON has correct structure with 3 categories', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      expect(Object.keys(data)).toHaveLength(3);
    });

    test('Each category has 10-15 escalas', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      Object.values(data).forEach(category => {
        expect(category.length).toBeGreaterThanOrEqual(10);
        expect(category.length).toBeLessThanOrEqual(15);
      });
    });

    test('Each escala has NOME and DATA fields', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      Object.values(data).forEach(category => {
        category.forEach(escala => {
          expect(escala).toHaveProperty('NOME');
          expect(escala).toHaveProperty('DATA');
          expect(typeof escala.NOME).toBe('string');
          expect(typeof escala.DATA).toBe('string');
        });
      });
    });

    test('Names are valid', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      const validNames = /^[A-Z][a-z]+$/;

      Object.values(data).forEach(category => {
        category.forEach(escala => {
          expect(escala.NOME).toMatch(validNames);
        });
      });
    });
  });

  describe('3. HTML Structure', () => {
    test('HTML file exists', () => {
      expect(fs.existsSync(indexHtmlPath)).toBe(true);
    });

    test('HTML has meta viewport tag for PWA', () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      expect(html).toContain('viewport');
    });

    test('HTML has meta theme-color', () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      expect(html).toContain('theme-color');
    });

    test('HTML has manifest link', () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      expect(html).toContain('manifest.json');
    });

    test('HTML references escalas.json', () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      expect(html).toContain('escalas.json');
    });
  });

  describe('4. PWA Manifest', () => {
    test('Manifest file exists', () => {
      const manifestPath = path.join(__dirname, '../manifest.json');
      expect(fs.existsSync(manifestPath)).toBe(true);
    });

    test('Manifest has required fields', () => {
      const manifestPath = path.join(__dirname, '../manifest.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      expect(manifest).toHaveProperty('name');
      expect(manifest).toHaveProperty('short_name');
      expect(manifest).toHaveProperty('start_url');
      expect(manifest).toHaveProperty('display');
      expect(manifest).toHaveProperty('theme_color');
      expect(manifest).toHaveProperty('background_color');
      expect(manifest).toHaveProperty('icons');
    });

    test('Manifest display type is valid', () => {
      const manifestPath = path.join(__dirname, '../manifest.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      const validDisplays = ['standalone', 'fullscreen', 'minimal-ui', 'browser'];
      expect(validDisplays).toContain(manifest.display);
    });

    test('Manifest theme color is valid hex', () => {
      const manifestPath = path.join(__dirname, '../manifest.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      const hexColor = /^#[0-9A-F]{6}$/i;
      expect(hexColor.test(manifest.theme_color)).toBe(true);
    });
  });

  describe('5. Service Worker', () => {
    test('Service Worker file exists', () => {
      const swPath = path.join(__dirname, '../sw.js');
      expect(fs.existsSync(swPath)).toBe(true);
    });

    test('Service Worker handles install event', () => {
      const sw = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf-8');
      expect(sw).toContain('self.addEventListener(\'install\'');
    });

    test('Service Worker handles fetch event', () => {
      const sw = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf-8');
      expect(sw).toContain('self.addEventListener(\'fetch\'');
    });

    test('Service Worker handles activate event', () => {
      const sw = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf-8');
      expect(sw).toContain('self.addEventListener(\'activate\'');
    });
  });

  describe('6. Data Completeness', () => {
    test('No duplicate names in same category', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      Object.values(data).forEach(category => {
        const names = category.map(e => e.NOME);
        const uniqueNames = new Set(names);
        expect(names.length).toBe(uniqueNames.size);
      });
    });

    test('Total number of escalas across all categories', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      const totalEscalas = Object.values(data).reduce((sum, category) => sum + category.length, 0);
      expect(totalEscalas).toBeGreaterThanOrEqual(30);
      expect(totalEscalas).toBeLessThanOrEqual(45);
    });

    test('Names are different across categories', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      const allNames = Object.values(data).flatMap(category => category.map(e => e.NOME));
      const uniqueNames = new Set(allNames);
      expect(allNames.length).toBe(uniqueNames.size);
    });
  });

  describe('7. PWA Functionality', () => {
    test('App loads JSON data correctly', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      expect(typeof data).toBe('object');
      expect(Object.keys(data)).toHaveLength(3);
    });

    test('All categories have at least one escala', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      Object.values(data).forEach(category => {
        expect(category.length).toBeGreaterThan(0);
      });
    });

    test('Each escala object has required properties', () => {
      const data = JSON.parse(fs.readFileSync(escalasPath, 'utf-8'));
      Object.values(data).forEach(category => {
        category.forEach(escala => {
          expect(typeof escala).toBe('object');
          expect(typeof escala.NOME).toBe('string');
          expect(typeof escala.DATA).toBe('string');
        });
      });
    });

    test('JSON structure is valid and parseable', () => {
      expect(() => JSON.parse(fs.readFileSync(escalasPath, 'utf-8'))).not.toThrow();
    });

    test('HTML structure is valid', () => {
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      expect(html).toBeTruthy();
      expect(html.length).toBeGreaterThan(0);
    });
  });
});
