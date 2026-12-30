import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
	const { add } = useAnecdoteActions();

	const handleAdd = async (e) => {
		e.preventDefault();
		add(e.target.anecdote.value);
		e.target.reset();
	};

	return (
		<div>
			<h2>create new</h2>
			<form onSubmit={handleAdd}>
				<div>
					<input data-testid="new" name="anecdote" />
				</div>
				<button type="submit">create</button>
			</form>
		</div>
	);
};
export default AnecdoteForm;
