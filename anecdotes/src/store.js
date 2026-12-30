import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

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

const useAnecdoteStore = create((set, get) => ({
	anecdotes: [],
	query: "",
	notification: "",
	actions: {
		add: async (content) => {
			const newAnecdote = await anecdoteService.createNew(content);
			set((state) => ({
				anecdotes: [...state.anecdotes, newAnecdote]
			}));
			console.log("added");
		},

		vote: async (id) => {
			const current = get().anecdotes.find((a) => a.id === id);
			console.log("voting on", current);
			if (!current) return;

			set({ notification: `You voted '${current.content}'` });
			setTimeout(() => set({ notification: "" }), 5000);

			await anecdoteService.voteAnecdote(current);
			set((state) => ({
				anecdotes: state.anecdotes.map((a) =>
					a.id === id ? { ...a, votes: a.votes + 1 } : a
				)
			}));
			console.log("vote updated");
		},

		setQuery: (query) => set({ query }),

		initialize: async () => {
			const anecdotes = await anecdoteService.getAll();
			set({ anecdotes });
		},

		delete: async (id) => {
			await anecdoteService.deleteAnecdote(id);
			set((state) => ({
				anecdotes: state.anecdotes.filter((a) => a.id !== id)
			}));
			set({ notification: "Anecdote Deleted" });
			setTimeout(() => set({ notification: "" }), 5000);
		}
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
	const notification = useAnecdoteStore((state) => state.notification);
	return { filteredAnecdotes, notification };
};
export const useAnecdoteActions = () =>
	useAnecdoteStore((state) => state.actions);
export const setQuery = (query) => useAnecdoteStore.setState({ query });
