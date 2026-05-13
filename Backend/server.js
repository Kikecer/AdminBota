import express from "express";
import cors from "cors"
import bcrypt from "bcrypt"

import studenRoutes from './routes/student.routes.js';
import acudienteRoutes from './routes/parents.routes.js';
import pagoRoutes from './routes/payment.routes.js';
import usuarioRoutes from './routes/user.routes.js';
import asistenciaRoutes from './routes/attendance.routes.js';
import notificacionRoutes from './routes/notification.routes.js';
import authRoutes from "./routes/auth.route.js"
import dashboardRoutes from "./routes/dashboard.route.js"
import whatsappRoutes from "./modules/whatsapp/whatsapp.routes.js"

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());


const PORT = process.env.PORT || 3000;
app.use('/api', studenRoutes);
app.use('/api', acudienteRoutes);
app.use('/api', pagoRoutes);
app.use('/api', usuarioRoutes);
app.use('/api', asistenciaRoutes);
app.use('/api', notificacionRoutes);
app.use("/api",authRoutes)
app.use("/api", dashboardRoutes)
app.use("/api", whatsappRoutes)

app.get("/", (req, res)=>{
    res.send("Api funcionando")
})

// const passwordlist = [
//     "joel123",
//     "juan123",
//     "andres123",
//    "alejandro123",
//    "guillermo123"
// ]

//  for(let i = 0; i < passwordlist.length; i++){
//     const hash = await bcrypt.hash(passwordlist[i], 10)
//     console.log(` Contraseña : ${passwordlist[i]}, hash: ${hash}`)

// }

app.listen(PORT, ()=>{
    console.log("Servidor corriendo LocalHost...", PORT)
})