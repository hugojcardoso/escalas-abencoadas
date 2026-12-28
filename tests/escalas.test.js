/**
 * Test Suite for Escalas Abençoadas - Acceptance Criteria Validation
 */

const fs = require('fs');
const path = require('path');

// Test Configuration
const FIRST_NAMES = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos', 'Fernanda', 'Lucas', 'Juliana', 'Gabriel', 'Larissa', 'Marcos', 'Patricia', 'Ricardo', 'Amanda', 'Daniel', 'Bianca', 'André', 'Mariana', 'Camila', 'Thiago', 'Cecília', 'Felipe', 'Renata', 'Bruno'];

const EXPECTED_CATEGORIES = ['Recepção', 'Sonorização', 'Escada'];

const JANUARY_2027 = {
    year: 2027,
    month: 0 // January is 0 in JavaScript
};

const MIN_SCALES_PER_CATEGORY = 10;
const MAX_SCALES_PER_CATEGORY = 15;

class EscalasTestRunner {
    constructor() {
        this.passed = 0;
        this.failed = 0;
        this.errors = [];
        this.warnings = [];
    }

    // Test: JSON file exists
    testJSONFileExists() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            if (fs.existsSync(filePath)) {
                console.log('✓ PASS: JSON file exists');
                this.passed++;
                return true;
            } else {
                this.errors.push('JSON file does not exist at expected location');
                console.log('✗ FAIL: JSON file does not exist');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking JSON file: ${error.message}`);
            console.log('✗ FAIL: Error checking JSON file');
            this.failed++;
            return false;
        }
    }

    // Test: JSON schema is valid
    testJSONSchema() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            // Check top-level structure
            if (!jsonData.categorias || !Array.isArray(jsonData.categorias)) {
                this.errors.push('JSON must have a "categorias" array at root');
                console.log('✗ FAIL: JSON missing "categorias" array');
                this.failed++;
                return false;
            }

            // Check each category structure
            const validSchema = jsonData.categorias.every(category => {
                if (!category.nome || typeof category.nome !== 'string') {
                    return false;
                }
                if (!category.escalas || !Array.isArray(category.escalas)) {
                    return false;
                }
                if (!category.escalas.every(escala => {
                    return escala.nome && typeof escala.nome === 'string' &&
                           escala.data && typeof escala.data === 'string' &&
                           this.isValidDate(escala.data);
                })) {
                    return false;
                }
                return true;
            });

            if (validSchema) {
                console.log('✓ PASS: JSON schema is valid');
                this.passed++;
                return true;
            } else {
                this.errors.push('JSON schema validation failed');
                console.log('✗ FAIL: JSON schema validation failed');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error parsing JSON: ${error.message}`);
            console.log('✗ FAIL: Error parsing JSON');
            this.failed++;
            return false;
        }
    }

    // Test: Categories are correct
    testCategories() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            const actualCategories = jsonData.categorias.map(c => c.nome);
            const hasExpectedCategories = EXPECTED_CATEGORIES.every(cat =>
                actualCategories.includes(cat)
            );

            if (hasExpectedCategories) {
                console.log('✓ PASS: Categories are correct');
                this.passed++;
                return true;
            } else {
                this.errors.push(`Expected categories: ${EXPECTED_CATEGORIES.join(', ')}`);
                console.log('✗ FAIL: Categories are incorrect');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking categories: ${error.message}`);
            console.log('✗ FAIL: Error checking categories');
            this.failed++;
            return false;
        }
    }

    // Test: Dates are only Saturdays and Sundays from January 2027
    testDates() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            let allValid = true;
            jsonData.categorias.forEach(category => {
                category.escalas.forEach(escala => {
                    const date = new Date(escala.data);
                    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
                    const yearMatch = date.getFullYear() === JANUARY_2027.year;
                    const monthMatch = date.getMonth() === JANUARY_2027.month;

                    console.log(`Date: ${escala.data} | Day of week: ${dayOfWeek} (0=Sun, 6=Sat) | Year match: ${yearMatch} | Month match: ${monthMatch} | Category: "${category.nome}"`);

                    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                        this.errors.push(`Invalid date: ${escala.data} is not a weekend in category "${category.nome}"`);
                        allValid = false;
                    }

                    if (!yearMatch || !monthMatch) {
                        this.errors.push(`Date out of January 2027: ${escala.data} in category "${category.nome}"`);
                        allValid = false;
                    }
                });
            });

            if (allValid) {
                console.log('✓ PASS: All dates are Saturdays/Sundays from January 2027');
                this.passed++;
                return true;
            } else {
                console.log('✗ FAIL: Date validation failed');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking dates: ${error.message}`);
            console.log('✗ FAIL: Error checking dates');
            this.failed++;
            return false;
        }
    }

    // Test: Names are valid first names only
    testNames() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            let allValid = true;
            jsonData.categorias.forEach(category => {
                category.escalas.forEach(escala => {
                    const normalized = escala.nome.toLowerCase().trim();
                    const isValid = FIRST_NAMES.some(name =>
                        normalized === name.toLowerCase()
                    );

                    if (!isValid) {
                        this.errors.push(`Invalid name: "${escala.nome}" in category "${category.nome}"`);
                        allValid = false;
                    }
                });
            });

            if (allValid) {
                console.log('✓ PASS: All names are valid first names');
                this.passed++;
                return true;
            } else {
                console.log('✗ FAIL: Name validation failed');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking names: ${error.message}`);
            console.log('✗ FAIL: Error checking names');
            this.failed++;
            return false;
        }
    }

    // Test: Each category has 10-15 scales
    testScalesCount() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            let allValid = true;
            jsonData.categorias.forEach(category => {
                const scaleCount = category.escalas.length;
                if (scaleCount < MIN_SCALES_PER_CATEGORY || scaleCount > MAX_SCALES_PER_CATEGORY) {
                    this.errors.push(
                        `Category "${category.nome}" has ${scaleCount} scales, ` +
                        `expected ${MIN_SCALES_PER_CATEGORY}-${MAX_SCALES_PER_CATEGORY}`
                    );
                    allValid = false;
                }
            });

            if (allValid) {
                console.log('✓ PASS: Each category has 10-15 scales');
                this.passed++;
                return true;
            } else {
                console.log('✗ FAIL: Scales count validation failed');
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking scales count: ${error.message}`);
            console.log('✗ FAIL: Error checking scales count');
            this.failed++;
            return false;
        }
    }

    // Test: Total number of scales
    testTotalScales() {
        const filePath = path.join(__dirname, '../escalas.json');
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(fileContent);

            const totalScales = jsonData.categorias.reduce(
                (sum, category) => sum + category.escalas.length, 0
            );

            if (totalScales === 30) {
                console.log(`✓ PASS: Total of ${totalScales} scales (10 per category × 3 categories)`);
                this.passed++;
                return true;
            } else {
                this.errors.push(
                    `Total scales is ${totalScales}, expected 30 (3 categories × 10-15 scales each)`
                );
                console.log(`✗ FAIL: Total scales validation failed`);
                this.failed++;
                return false;
            }
        } catch (error) {
            this.errors.push(`Error checking total scales: ${error.message}`);
            console.log('✗ FAIL: Error checking total scales');
            this.failed++;
            return false;
        }
    }

    // Helper: Check if date is valid
    isValidDate(dateString) {
        return !isNaN(new Date(dateString).getTime());
    }

    // Run all tests
    runAllTests() {
        console.log('\n=== Escalas Abençoadas - Acceptance Criteria Tests ===\n');

        this.testJSONFileExists();
        this.testJSONSchema();
        this.testCategories();
        this.testDates();
        this.testNames();
        this.testScalesCount();
        this.testTotalScales();

        console.log('\n=== Test Summary ===');
        console.log(`Passed: ${this.passed}`);
        console.log(`Failed: ${this.failed}`);
        console.log(`Total: ${this.passed + this.failed}`);

        if (this.errors.length > 0) {
            console.log('\n=== Errors ===');
            this.errors.forEach(error => console.log(`- ${error}`));
        }

        return this.failed === 0;
    }
}

// Run tests if executed directly
if (require.main === module) {
    const runner = new EscalasTestRunner();
    const allPassed = runner.runAllTests();
    process.exit(allPassed ? 0 : 1);
}

module.exports = EscalasTestRunner;
