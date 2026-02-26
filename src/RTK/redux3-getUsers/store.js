import {configureStore} from '@reduxjs/toolkit'
import usersSliceReducer from './userSlice'

export const store=configureStore({
    reducer:{
        users:usersSliceReducer
    }
})
