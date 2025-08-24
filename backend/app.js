const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

const routes  = require('./routeController/route')
app.use("/api", routes );

const PORT = 8200;
app.listen(PORT , () => {
  console.log(`server is Running on http://localhost:${PORT}`);
})