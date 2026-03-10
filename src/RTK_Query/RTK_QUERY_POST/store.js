import {configureStore} from '@reduxjs/toolkit'
import {postUserApi} from './postUserApi'

export const store=configureStore({
  reducer:{
    [postUserApi.reducerPath]:postUserApi.reducer
  },
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(postUserApi.middleware)
})