import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const jokesBaseURL = "https://v2.jokeapi.dev/joke/";
const jokesCategories = [
	"Misc",
	"Programming",
	"Pun",
	"Spooky",
	"Christmas",
];

app.use(express.static("public"));
app.use(express.json());

app.get("/", async (req, res) => {
	try {
		const result = await axios.get(
			jokesBaseURL + "/any?safe-mode",
		);
		const joke = result.data;

		res.render("index.ejs", { content: joke });
	} catch (error) {
		res.render("index.ejs", { content: error.message });
	}
});

app.post("/get-joke", async (req, res) => {
	const choices = req.body;
	const categoriesChosen = jokesCategories.filter((category) =>
		choices.includes(category.toLowerCase()),
	);

	if (categoriesChosen.length === 0) {
		categoriesChosen.push("any");
	}

	try {
		const result = await axios.get(
			jokesBaseURL + categoriesChosen.toString() + "?safe-mode",
		);
		const joke = result.data;

		res.send("joke-chunk.ejs", { content: joke });
	} catch (error) {
		res.send("joke-chunk.ejs", { content: error.message });
	}
});

app.listen(port, () => {
	console.log(`app listening on port: ${port}`);
});
