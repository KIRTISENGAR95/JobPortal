import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  jobs: [],
  loading: false,
  error: null,
}

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setJobs: (state, action) => {
      state.jobs = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { setLoading, setJobs, setError } = jobSlice.actions
export default jobSlice.reducer
