import { useAnecdotes, useAnecdoteActions } from "../store";

const AnecdoteList = () => {
	const { filteredAnecdotes: anecdotes } = useAnecdotes();
	const sortedAnecdotes = [...anecdotes].toSorted((a, b) => b.votes - a.votes);
	const { vote, delete: deleteAnecdote } = useAnecdoteActions();

	const handleDelete = (id, anecdote) => {
		if (window.confirm(`Are you sure you want to delete "${anecdote}"?`))
			deleteAnecdote(id);
	};

	return (
		<div>
			{sortedAnecdotes.map((anecdote) => (
				<div key={anecdote.id}>
					<div>{anecdote.content}</div>
					<div>
						has {anecdote.votes}
						<button onClick={() => vote(anecdote.id)}>vote</button>
						{anecdote.votes === 0 && (
							<button
								onClick={() => handleDelete(anecdote.id, anecdote.content)}
							>
								delete
							</button>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export default AnecdoteList;
