const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    setupNodeEvents(on, config) {},
    env: {
      hideCredentials: false
},
  baseUrl: 'http://localhost:3000/api'
  }
});
