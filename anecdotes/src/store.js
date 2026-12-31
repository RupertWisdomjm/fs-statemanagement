import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

export const useAnecdoteStore = create((set, get) => ({
	anecdotes: [],
	query: "",
	notification: "",
	actions: {
		add: async (content) => {
			const newAnecdote = await anecdoteService.createNew(content);
			set((state) => ({
				anecdotes: [...state.anecdotes, newAnecdote]
			}));
		},

		vote: async (id) => {
			const current = get().anecdotes.find((a) => a.id === id);
			if (!current) return;

			set({ notification: `you voted '${current.content}'` });
			setTimeout(() => set({ notification: "" }), 5000);

			await anecdoteService.voteAnecdote(current);
			set((state) => ({
				anecdotes: state.anecdotes.map((a) =>
					a.id === id ? { ...a, votes: a.votes + 1 } : a
				)
			}));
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
	const filteredAnecdotes = initialAnecdotes
		.filter((a) =>
			String(a.content ?? "")
				.toLocaleLowerCase()
				.includes(query)
		)
		.toSorted((a, b) => b.votes - a.votes);
	const notification = useAnecdoteStore((state) => state.notification);
	return { filteredAnecdotes, notification };
};
export const useAnecdoteActions = () =>
	useAnecdoteStore((state) => state.actions);
export const useSetQuery = (query) => useAnecdoteStore.setState({ query });
