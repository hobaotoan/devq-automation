export default {
  name: "Devq-automation",
  prd: "./prd",
  testIdPrefix: "TC",
  envFile: ".env.dev",
  framework: "playwright",
  headless: true,
  isolated: false,
  prdSource: "local",
  aiProvider: "devant",
};

