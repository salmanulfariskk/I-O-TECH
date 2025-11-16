import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './redux/slices/searchSlice'
import languageReducer from './redux/slices/languageSlice'
import formReducer from './redux/slices/formSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      search: searchReducer,
      language: languageReducer,
      form: formReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

