import { createSlice } from '@reduxjs/toolkit'

type CountState = {
	value: number
}

const initialState: CountState = {
	value: 0,
}

const countSlice = createSlice({
	name: 'count',
	initialState,
	reducers: {
		increase: (state) => {
			state.value += 1
		},
		decrease: (state) => {
			state.value -= 1
		},
		reset: (state) => {
			state.value = 0
		},
	},
})

export const countActions = countSlice.actions
export const increase = countSlice.actions.increase
export const decrease = countSlice.actions.decrease
export const reset = countSlice.actions.reset
export default countSlice.reducer



