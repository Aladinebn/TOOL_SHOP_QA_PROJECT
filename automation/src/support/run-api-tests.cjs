const path = require("node:path");
const dotenv = require("dotenv");
const newman = require("newman");

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const collectionPath = path.resolve(
  __dirname,
  "../../../manual-testing/API/LOGIN.postman_collection.json",
);

const requiredVariables = ["API_URL", "TU_PWD", "BAD_PWD", "MAIL_DOMAIN"];

const missingVariables = requiredVariables.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
  console.error(
    `Missing environment variables: ${missingVariables.join(", ")}`,
  );
  process.exit(1);
}

newman.run(
  {
    collection: collectionPath,

    envVar: [
      { key: "API_URL", value: process.env.API_URL },
      { key: "TU_PWD", value: process.env.TU_PWD },
      { key: "BAD_PWD", value: process.env.BAD_PWD },
      { key: "MAIL_DOMAIN", value: process.env.MAIL_DOMAIN },
    ],

    reporters: ["cli", "junit"],

    reporter: {
      junit: {
        export: path.resolve(__dirname, "../reports/postman-report.xml"),
      },
    },
  },
  (err, summary) => {
    if (err) {
      console.error("Newman execution error:", err);
      process.exit(1);
    }

    if (summary.run.failures.length > 0) {
      console.error("API tests failed.");
      process.exit(1);
    }

    console.log("All API tests passed.");
  },
);
