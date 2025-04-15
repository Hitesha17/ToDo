require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const todoRoutes = require("./routes/todoRoutes");
  


const app = express();
app.use(express.json());
app.use(cors());



mongoose.connect(process.env.MONGO_URI)
    .then(()=> console.log("Mongo DB is connected"))
    .catch((err)=>console.log("Mongo Conncetion error",err));


app.use("/api/todos",todoRoutes);

const PORT = process.env.PORT ||5000;
app.listen(PORT,() =>{ 
console.log(`server has started....`);
console.log(`server is runnning on port ${PORT}`);
});