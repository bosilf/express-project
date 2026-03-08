import express from "express"
import expressLayouts from "express-ejs-layouts"
import characterRouter from "./routes/characterRouter.js"
import aboutRouter from "./routes/aboutRouter.js"
import * as path from "path"
import "dotenv/config"

const app = express()
app.set("view engine", "ejs")

app.use(expressLayouts)
app.set("layout", "layout")
const __dirname = path.resolve()
app.set("views", path.join(__dirname, "views"))

const port = process.env.PORT || 3000

app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
    res.render("pages/index", {
        title: "Home",
        currentPage: "home"

    })
})


app.use("/", characterRouter)
app.use("/", aboutRouter)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})