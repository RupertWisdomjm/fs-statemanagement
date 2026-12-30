const baseUrl = "http://localhost:3001/anecdotes";

// fetch all anecdotes
const getAll = async () => {
	console.log("getting all");
	const response = await fetch(baseUrl);
	if (!response.ok) throw new Error("Failed to fetch");
	return await response.json();
};

const createNew = async (content) => {
	console.log("creating new");
	const options = {
		method: "POST",
		body: JSON.stringify({ content, votes: 0 }),
		headers: { "Content-Type": "application/json" }
	};

	const response = await fetch(baseUrl, options);

	if (!response.ok) throw new Error("Failed to create");

	return await response.json();
};

const voteAnecdote = async (anecdote) => {
	const updatedAnecdote = { ...anecdote, votes: anecdote.votes + 1 };
	const options = {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(updatedAnecdote)
	};

	const response = await fetch(`${baseUrl}/${anecdote.id}`, options);

	if (!response.ok) throw new Error("Failed to vote");

	return await response.json();
};

const deleteAnecdote = async (id) => {
	console.log("deleting");
	const options = {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ id })
	};

	const response = await fetch(`${baseUrl}/${id}`, options);

	if (!response.ok) throw new Error("Failed to delete");
	return await response.json();
};
export default { getAll, createNew, voteAnecdote, deleteAnecdote };
