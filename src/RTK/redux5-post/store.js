import {configureStore} from '@reduxjs/toolkit'
import usersPostSliceReducer from './usersPostSlice'

export const store=configureStore({
    reducer:{
        users:usersPostSliceReducer
    }
})