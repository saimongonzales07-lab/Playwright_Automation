const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');

// Generate timestamp
const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, '-');

// Create unique report folder
const reportPath = `reports/html-report-${timestamp}`;

// Generate report
report.generate({
  jsonDir: 'reports',
  reportPath: reportPath,
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest'
    },
    device: 'Local test machine',
    platform: {
      name: 'windows',
      version: '10'
    }
  },
  customData: {
    title: 'Execution Info',
    data: [
      { label: 'Project', value: 'Playwright BDD Framework' },
      { label: 'Execution Time', value: new Date().toLocaleString() }
    ]
  }
});

console.log(`✅ Report generated at: ${reportPath}`);
