//const { features } = require("node:process");

module.exports ={
    default:{
        require:[
            'step-definitions/**/*.js',
            'features/support/**/*.js'
            

        ],
        // paths:[
        //     'features/**/*.feature'
        // ],
         format: [
      'progress-bar',
      'json:reports/cucumber-report.json',
       'allure-cucumberjs/reporter'
         ]
    }
};