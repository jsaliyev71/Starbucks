import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


const initialState = {
    data: [], 
    loading: false,
    error: null,
    categories: [],
    categoryData: [],
}

export const fetchData = createAsyncThunk(
    'data',
    async () => {
        const res = await fetch('https://starbucks-data.vercel.app/data/Starbucks.json');
        return await res.json();
    }
)


export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
        .addCase(fetchData.pending, (state) => {
            state.loading = true
            state.error = null
        })
        .addCase(fetchData.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload
            state.categories = [...new Set(state.data.map(itm => itm.subcategory))];
        })
        .addCase(fetchData.rejected, (state) => {
            state.loading = false
            state.error = 'Failed to fetch users.'
        })
  },
});

export default dataSlice.reducer;

