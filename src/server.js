const { redirectUrl } = require("./controllers/url.controller");
require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.get("/:shortCode", redirectUrl);