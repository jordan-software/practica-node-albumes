const express = require("express");
require("dotenv").config();

const albumRoutes = require("./routes/albumRoutes");

const app = express();

app.use(express.json());
app.use("/api/albumes", albumRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});
