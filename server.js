const express = require("express");
const allRoutes = require('./app');
const { PORT } = require("./src/config/envConfig");
const connectdb = require("./src/config/connection")

const app = express();

app.use(express.json());
connectdb();

app.use('/api', allRoutes)
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
});





// const express = require("express");
// const allRoutes = require("./app");
// const { PORT } = require("./src/config/envConfig");
// const connectdb = require("./src/config/connection");

// const app = express();

// app.use(express.json());

// // DB Connect
// connectdb();

// // Routes
// app.use("/api", allRoutes);

// app.listen(PORT, () => {
//   console.log(`✅ Server is running on port ${PORT}`);
// });





