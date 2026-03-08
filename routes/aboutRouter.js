import express from 'express';
import { type } from 'node:os';
import { text } from 'node:stream/consumers';

const aboutRouter = express.Router()

aboutRouter.get("/about", (req, res) => {
    res.render("pages/about-page", {
        title: `About me`,
        type: "about",
        subtitle: "Emelie Boman Silfverberg",
        text: "Text about me. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "emelie.jpg",
        currentPage: "about"
    })
})

export default aboutRouter