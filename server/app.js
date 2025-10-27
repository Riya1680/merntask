import express from "express"
import { connectDb } from "./src/config/db.js"
import userRoutes from "./src/router/userRoutes.js"
import cors from "cors"

const app = express()
connectDb()

// app.get('/', (req, res) =>
//     res.send("hello jee")
// } )

app.use(express.json())

// app.use({
//     cors: "http://localhost:5173/"
// })

app.use("/user", userRoutes)

app.listen(4000, () => {
    console.log("server running on 4000")
})