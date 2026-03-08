import { configureStore } from '@reduxjs/toolkit';
import dataReducer from '../slice/dataSlice.js';
import basketReducer from '../slice/basketSlice.js'

export const store = configureStore({
  reducer: {
    data: dataReducer,
    basket: basketReducer,
  },
});
