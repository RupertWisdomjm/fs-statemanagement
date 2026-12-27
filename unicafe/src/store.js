import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const useStatisticsStore = create((set) => ({
	good: 0,
	neutral: 0,
	bad: 0,
	all: 0,
	average: (state) =>
		state.all === 0 ? 0 : (state.good - state.bad) / state.all,
	positive: (state) => (state.all === 0 ? 0 : (state.good / state.all) * 100),
	actions: {
		incrementGood: () =>
			set((state) => ({ good: state.good + 1, all: state.all + 1 })),
		incrementNeutral: () =>
			set((state) => ({ neutral: state.neutral + 1, all: state.all + 1 })),
		incrementBad: () =>
			set((state) => ({ bad: state.bad + 1, all: state.all + 1 }))
	}
}));

export const useStatisticsValues = () =>
	useStatisticsStore(
		useShallow((state) => ({
			good: state.good,
			neutral: state.neutral,
			bad: state.bad,
			all: state.all,
			average: state.average(state),
			positive: state.positive(state)
		}))
	);

export const useStatisticsActions = () =>
	useStatisticsStore((state) => state.actions);
