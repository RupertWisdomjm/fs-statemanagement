import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { useAnecdoteStore } from "./store";
import anecdoteService from "./services/anecdotes";

vi.mock("./services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    voteAnecdote: vi.fn(),
    deleteAnecdote: vi.fn()
  }
}));

const first = { id: "1", content: "First anecdote", votes: 2 };
const second = { id: "2", content: "Second anecdote", votes: 0 };
const actions = () => useAnecdoteStore.getState().actions;

describe("anecdote store", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    useAnecdoteStore.setState({ anecdotes: [], query: "", notification: "" });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("initializes anecdotes from the service", async () => {
    anecdoteService.getAll.mockResolvedValue([first, second]);

    await actions().initialize();

    expect(anecdoteService.getAll).toHaveBeenCalledOnce();
    expect(useAnecdoteStore.getState().anecdotes).toEqual([first, second]);
  });

  it("adds the anecdote returned by the service", async () => {
    anecdoteService.createNew.mockResolvedValue(second);
    useAnecdoteStore.setState({ anecdotes: [first] });

    await actions().add(second.content);

    expect(anecdoteService.createNew).toHaveBeenCalledWith(second.content);
    expect(useAnecdoteStore.getState().anecdotes).toEqual([first, second]);
  });

  it("votes for one anecdote and clears its notification after five seconds", async () => {
    anecdoteService.voteAnecdote.mockResolvedValue({ ...first, votes: 3 });
    useAnecdoteStore.setState({ anecdotes: [first, second] });

    await actions().vote(first.id);

    expect(anecdoteService.voteAnecdote).toHaveBeenCalledWith(first);
    expect(useAnecdoteStore.getState().anecdotes).toEqual([
      { ...first, votes: 3 }, second
    ]);
    expect(useAnecdoteStore.getState().notification).toBe("you voted 'First anecdote'");

    vi.advanceTimersByTime(5000);
    expect(useAnecdoteStore.getState().notification).toBe("");
  });

  it("leaves state unchanged when voting for an unknown id", async () => {
    useAnecdoteStore.setState({ anecdotes: [first] });

    await actions().vote("missing");

    expect(anecdoteService.voteAnecdote).not.toHaveBeenCalled();
    expect(useAnecdoteStore.getState().anecdotes).toEqual([first]);
  });

  it("deletes only the requested anecdote after the service succeeds", async () => {
    anecdoteService.deleteAnecdote.mockResolvedValue({});
    useAnecdoteStore.setState({ anecdotes: [first, second] });

    await actions().delete(second.id);

    expect(anecdoteService.deleteAnecdote).toHaveBeenCalledWith(second.id);
    expect(useAnecdoteStore.getState().anecdotes).toEqual([first]);
    expect(useAnecdoteStore.getState().notification).toBe("Anecdote Deleted");

    vi.advanceTimersByTime(5000);
    expect(useAnecdoteStore.getState().notification).toBe("");
  });

  it("updates the filter query", () => {
    actions().setQuery("first");

    expect(useAnecdoteStore.getState().query).toBe("first");
  });
});
