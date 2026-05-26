

const express = require('express');

const app = express();
const PORT = 8000;

const router = express.Router();
app.use(router);

app.get("/health", (req, res) => {
  const healthcheck = {
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
    environment: "development",
  };

  res.status(200).json(healthcheck);
});

app.listen(PORT, (error) =>{
    if(!error)
        console.log("Server is Successfully Running and App is listening on port "+ PORT);
    else 
        console.log("Error occurred, server can't start", error);
    }
);