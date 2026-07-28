const report = require('multiple-cucumber-html-reporter');

report.generate({

    jsonDir: 'reports',

    reportPath: 'reports',

    reportName: 'ParaBank Automation Report',

    pageTitle: 'ParaBank Test Execution Report',

    displayDuration: true,

    metadata: {
        browser: {
            name: 'chrome',
            version: 'latest'
        },
        device: 'Local Test Machine',
        platform: {
            name: 'windows',
            version: '11'
        }
    },

    customData: {
        title: 'Execution Information',
        data: [
            { label: 'Project', value: 'ParaBank Automation' },
            { label: 'Framework', value: 'Playwright + Cucumber' },
            { label: 'Executed By', value: 'Avantika' }
        ]
    }

});