import {configureStore} from '@reduxjs/toolkit'
import {usersGetApi} from './usersGetApi'

export const store=configureStore({
  reducer:{
    [usersGetApi.reducerPath]:usersGetApi.reducer
  },
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(usersGetApi.middleware)
})