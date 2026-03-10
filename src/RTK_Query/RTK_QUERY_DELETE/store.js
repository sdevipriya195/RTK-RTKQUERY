import {configureStore} from '@reduxjs/toolkit'
import { deleteUserApi } from './deleteUserApi'

export const store=configureStore({
  reducer:{
    [deleteUserApi.reducerPath]:deleteUserApi.reducer
  },
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(deleteUserApi.middleware)
})