import express from "express"
import { shonenCharacters, shojoCharacters } from "../data/data.js"

const router = express.Router()

function getAnimeList(characters) {
    const animeSet = new Set(characters.map(animeChar => animeChar.anime))
    return Array.from(animeSet)
}

router.get("/characters/:type", (req, res) => {
    const { type } = req.params
    const { anime } = req.query

    const data = {
        shonen: shonenCharacters,
        shojo: shojoCharacters
    }

    let characters = data[type] || []

    if (anime) {
        characters = characters.filter(
            animeChar => animeChar.anime.toLowerCase() === anime.toLowerCase()
        )
    }

    const animeList = getAnimeList(data[type])

    res.render("pages/anime-characters", {
        title: `${type} characters`,
        items: characters,
        item: null,
        type,
        selectedAnime: anime || null,
        animeList,
        currentPage: `${type}`,
    });
});

router.get("/characters/:type/:id", (req, res) => {
    const { type, id } = req.params
    const { anime } = req.query

    const data = {
        shonen: shonenCharacters,
        shojo: shojoCharacters
    };

    let characters = data[type] || []

    if (anime) {
        characters = characters.filter(
        animeChar => animeChar.anime.toLowerCase() === anime.toLowerCase()
        )
    }

    const item = characters.find(animeChar => animeChar.id === parseInt(id))
    const animeList = getAnimeList(data[type])


    res.render("pages/anime-characters", {
        title: `${type} characters`,
        items: characters,
        item,
        type,
        selectedAnime: anime || null,
        animeList,
        currentPage: `${type}`,
    })
})

export default router