import { create } from "zustand";

const anecdotesAtStart = [
	"If it hurts, do it more often",
	"Adding manpower to a late software project makes it later!",
	"The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
	"Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
	"Premature optimization is the root of all evil.",
	"Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it."
];

const getId = () => (100000 * Math.random()).toFixed(0);

const asObject = (anecdote) => ({
	content: anecdote,
	id: getId(),
	votes: 0
});

const useAnecdoteStore = create((set) => ({
	anecdotes: anecdotesAtStart.map(asObject),
	query: "",
	actions: {
		add: (content) =>
			set((state) => ({
				anecdotes: [...state.anecdotes, asObject(content)]
			})),
		vote: (id) =>
			set((state) => ({
				anecdotes: state.anecdotes.map((a) =>
					a.id === id ? { ...a, votes: a.votes + 1 } : a
				)
			})),
		setQuery: (query) => set({ query })
	}
}));

export const useAnecdotes = () => {
	const initialAnecdotes = useAnecdoteStore((state) => state.anecdotes);
	const query = useAnecdoteStore((state) => state.query);
	const filteredAnecdotes = initialAnecdotes.filter((a) =>
		String(a.content ?? "")
			.toLocaleLowerCase()
			.includes(query)
	);
	return filteredAnecdotes;
};
export const useAnecdoteActions = () =>
	useAnecdoteStore((state) => state.actions);
export const setQuery = (query) => useAnecdoteStore.setState({ query });
