const jokes = document.querySelector("#jokes");
const jokesForm = document.forms.jokesForm;

jokes.addEventListener("click", (e) => {
	if (e.target.classList.contains("joke__toggle-btn")) {
		const joke = e.target.parentElement;

		joke.classList.toggle("is-active");
	}
});

jokesForm.addEventListener("submit", async (e) => {
	e.preventDefault();

	const form = e.target;
	const checkboxes = form.querySelectorAll(
		'input[type="checkbox"]:checked',
	);
	const checkedOptions = [];

	checkboxes.forEach((checkbox) => {
		checkedOptions.push(checkbox.name);
	});

	const joke = await fetchJoke(checkedOptions);

	appendJoke(joke);
});

async function fetchJoke(options) {
	try {
		const response = await fetch("/get-joke", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(options),
		});
		console.log(response);
		if (!response.ok) {
			throw new Error(`Response status: ${response.status}`);
		}

		const result = await response.text();

		console.log(result);
	} catch (error) {
		console.log(error);
	}
}

function appendJoke(joke) {
	const jokesParent = document.querySelector("#jokesParent");

	jokesParent.insertAdjacentHTML("afterbegin", joke);
}
