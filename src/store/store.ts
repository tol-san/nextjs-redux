import { configureStore } from '@reduxjs/toolkit'
import countReducer from '@/features/countSlice'
import cartReducer from '@/features/cartSlice'

export const makeStore = () => {
    return configureStore({
            reducer: {
                count: countReducer,
                cart: cartReducer,
            }
    })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']