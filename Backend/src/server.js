const app = require("./app");
const { config } = require("./config");

const PORT = config.port || 4000;

app.listen(PORT, () => {
  console.log(`🚀 STEAKZ API running on port ${PORT}`);
});