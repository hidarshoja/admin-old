import { configureStore } from '@reduxjs/toolkit'
import userSlice from '../features/user/userSlice'
import personSlice from '../features/person/personSlice'

export const store = configureStore({
  reducer: {
    user: userSlice,
    person: personSlice
  },
})