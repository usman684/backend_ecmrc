const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ FIXED MONGO URI
mongoose.connect(
  "mongodb://admin:GbV26WYn6Rpns4iG@ac-yu8aqjk-shard-00-00.oiqo8is.mongodb.net:27017,ac-yu8aqjk-shard-00-01.oiqo8is.mongodb.net:27017,ac-yu8aqjk-shard-00-02.oiqo8is.mongodb.net:27017/?ssl=true&replicaSet=atlas-ctvb3g-shard-0&authSource=admin&appName=Cluster0/myshop"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const productRoutes = require("./routes/productRoutes");

// ✅ OK
app.use("/", productRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
}); 