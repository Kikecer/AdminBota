import express from "express";
import cors from "cors";
import routes from "./routes/student.routes.js";
import nodemon from "nodemon";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});