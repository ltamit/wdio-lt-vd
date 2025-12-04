// exports.config = {
//   user: process.env.LT_USERNAME || "YOUR_USERNAME",
//   key: process.env.LT_ACCESS_KEY || "YOUR_ACCESS_KEY",
  
//   updateJob: false,
//   specs: ["./specs/android-test.js"],
//   exclude: [],

//   services: [
//         ['lambdatest', {
//             tunnel: false,
//             setSessionName: true,
//             setSessionStatus: true
//         }],

//         ["lambdatest-test-case-analytics", {}]

//     ],

//   beforeTest: async function (test /*, context */) {
//     // Use the test title in the marker if you want
//     const name = (test.fullTitle || test.title || 'Unnamed').replace(/\s+/g, ' ').trim();
//     await browser.execute(`lambda-testCase-start=${name}`);
//   },
  
//     afterTest: async function (test, context, { passed /* , retries */ }) {
//     const name = (test.fullTitle || test.title || 'Unnamed').replace(/\s+/g, ' ').trim();
//     await browser.execute(`lambda-testCase-end=${name}`);
//     },

//   commonCapabilities: {
//     build: "LT_Appium_NodeJS_WebDriverIO_App_Automation",
//     // name: "Sample Parallel Test - WebDriverIO",
//     isRealMobile: true,
//     devicelog: true, 
//     visual: true,
//   },

//   capabilities: [
//     {
//       platformName: "Android",
//       deviceName: ".*",
//       autoGrantPermissions: true,
//       appProfiling: true,
//       // name: "Sample Parallel Test - WebDriverIO",
//       app: process.env.LT_APP_ID||"lt://APP1016032111760693965341492",
//      },
//     // {
//     //   platformName: "Android",
//     //   deviceName: ".*",
//     //   name: "Sample Parallel Test - WebDriverIO",
//     //   app: process.env.LT_APP_ID||"lt://proverbial-android",
//     // },
//   ],

//   logLevel: "info",
//   coloredLogs: true,
//   screenshotPath: "./errorShots/",
//   baseUrl: "https://mobile-hub.lambdatest.com",
//   waitforTimeout: 10000,
//   connectionRetryTimeout: 90000,
//   connectionRetryCount: 3,
//   path: "/wd/hub",
//   hostname: process.env.LT_GRID_URL||"mobile-hub.lambdatest.com",
//   port: 80,

//   framework: "mocha",
//   mochaOpts: {
//     ui: "bdd",
//     timeout: 20000,
//   },
// };

// exports.config.capabilities.forEach(function (caps) {
//   for (var i in exports.config.commonCapabilities)
//     caps[i] = caps[i] || exports.config.commonCapabilities[i];
// });

exports.config = {
  //
  // LambdaTest Credentials
  //
  user: process.env.LT_USERNAME || "YOUR_USERNAME",
  key: process.env.LT_ACCESS_KEY || "YOUR_ACCESS_KEY",

  //
  // Test specifications
  //
  specs: ["./specs/android-test.js"],
  exclude: [],

  //
  // Allow up to 50 parallel executions
  //
  maxInstances: 50,

  //
  // Common capabilities applied to all sessions
  //
  commonCapabilities: {
    build: "LT_Appium_NodeJS_WebDriverIO_App_Automation",
    name: "Sample Parallel Test - WebDriverIO",
    isRealMobile: false,
    devicelog: true,
    visual: true,
    app: process.env.LT_APP_ID || "lt://APP10160301691764834768757307",
  },

  //
  // 🔥 Generate 50 capability objects dynamically
  //
  capabilities: Array.from({ length: 50 }).map(() => ({
    platformName: "Android",
    deviceName: "Pixel.*",
    platformVersion: "13"   // any available Android device
  })),

  //
  // WDIO Settings
  //
  logLevel: "info",
  coloredLogs: true,
  screenshotPath: "./errorShots/",
  baseUrl: "https://mobile-hub.lambdatest.com",
  waitforTimeout: 10000,
  connectionRetryTimeout: 90000,
  connectionRetryCount: 3,
  path: "/wd/hub",
  hostname: process.env.LT_GRID_URL || "mobile-hub.lambdatest.com",
  port: 80,

  //
  // Mocha settings
  //
  framework: "mocha",
  mochaOpts: {
    ui: "bdd",
    timeout: 20000,
  },
};

//
// Merge common capabilities into each capability entry
//
exports.config.capabilities.forEach((caps) => {
  for (const key in exports.config.commonCapabilities) {
    caps[key] = caps[key] || exports.config.commonCapabilities[key];
  }
});
