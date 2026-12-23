require("dotenv").config();

module.exports = {
  default: {
    requireModule: ["tsx/cjs"],

    require: ["src/support/**/*.ts", "src/step-definitions/**/*.ts"],

    paths: ["features/**/*.feature"],

    format: ["progress-bar", "html:reports/cucumber-report.html"],

    parallel: 1,
  },
};
