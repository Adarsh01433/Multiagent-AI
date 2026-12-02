import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import dns from "dns"
import router from "./routes/auth.route.js";

// change dns server
dns.setServers(["1.1.1.1", "8.8.8.8"])

dotenv.config();

const port = process.env.PORT || 8001;

const app = express();
app.use(express.json());

app.use("/", router)

app.get("/", (req, res) => {
    res.json({ message: "Hello from auth service" })
})

app.listen(port, () => {
    console.log(`Auth service is running on port ${port}`)
    connectDB()
})