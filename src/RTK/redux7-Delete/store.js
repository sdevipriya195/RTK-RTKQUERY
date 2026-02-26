import {configureStore} from '@reduxjs/toolkit'
import usersDeleteSliceReducer from './usersDeleteSlice'

export const store=configureStore({
    reducer:{
        users:usersDeleteSliceReducer
    }
})