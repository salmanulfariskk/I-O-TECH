import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface SearchState {
  query: string
  isSearchOpen: boolean
}

const initialState: SearchState = {
  query: '',
  isSearchOpen: false,
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
    setSearchOpen: (state, action: PayloadAction<boolean>) => {
      state.isSearchOpen = action.payload
    },
    clearSearch: (state) => {
      state.query = ''
      state.isSearchOpen = false
    },
  },
})

export const { setQuery, setSearchOpen, clearSearch } = searchSlice.actions
export default searchSlice.reducer

