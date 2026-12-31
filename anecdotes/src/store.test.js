import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";

vi.mock("./services/anecdotes", () => ({
	default: {
		getAll: vi.fn(),
		createNew: vi.fn(),
		voteAnecdote: vi.fn(),
		deleteAnecdote: vi.fn()
	}
}));

import anecdoteService from "./services/anecdotes";
import {
	useAnecdoteStore,
	useAnecdotes,
	useSetQuery,
	useAnecdoteActions
} from "./store";

beforeEach(() => {
	useAnecdoteStore.setState({ anecdotes: [], query: "" });
	vi.clearAllMocks();
});

describe("useAnecdoteStore", () => {
	it("initialize loads notes from service", async () => {
		const mockAnecdotes = [{ id: 1, content: "test", votes: 0 }];
		anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

		const { result } = renderHook(() => useAnecdoteActions());
		await act(async () => {
			await result.current.initialize();
		});

		const { result: anecdotesResult } = renderHook(() => useAnecdoteStore());
		expect(anecdotesResult.current.anecdotes).toEqual(mockAnecdotes);
	});

	it("verifies anecdotes from the store sorted by votes", async () => {
		const mockAnecdotes = [
			{ id: 1, content: "test", votes: 2 },
			{ id: 2, content: "test2", votes: 1 },
			{ id: 3, content: "test3", votes: 0 },
			{ id: 4, content: "test4", votes: 3 }
		];

		anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

		const { result } = renderHook(() => useAnecdoteStore());
		await act(async () => {
			await result.current.actions.initialize();
		});

		const { result: anecdotesResult } = renderHook(() => useAnecdotes());
		expect(anecdotesResult.current.filteredAnecdotes[0].votes).toBe(3);
	});

	it("filters anecdotes by query", async () => {
		const mockAnecdotes = [
			{ id: 1, content: "test", votes: 2 },
			{ id: 2, content: "other", votes: 1 }
		];
		anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

		const { result } = renderHook(() => useAnecdoteActions());
		await act(async () => {
			await result.current.initialize();
			await result.current.setQuery("test");
		});

		const { result: filteredResult } = renderHook(() => useAnecdotes());
		expect(filteredResult.current.filteredAnecdotes[0].id).toBe(1);
	});

	it("vote increases votes by 1", async () => {
		const mockAnecdote = [{ id: 1, content: "test", votes: 0 }];
		anecdoteService.getAll.mockResolvedValue(mockAnecdote);
		const { result } = renderHook(() => useAnecdoteActions());

		await act(async () => {
			await result.current.initialize();
			await result.current.vote(1);
		});

		const { result: storeResult } = renderHook(() => useAnecdoteStore());
		expect(storeResult.current.anecdotes[0].votes).toBe(1);
	});
});
