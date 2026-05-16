import { configureStore } from '@reduxjs/toolkit'
import authSlice from './features/authSlice'
import jobSlice from './features/jobSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    jobs: jobSlice,
  },
})
