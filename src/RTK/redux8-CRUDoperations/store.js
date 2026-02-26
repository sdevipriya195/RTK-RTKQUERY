import {configureStore} from '@reduxjs/toolkit'
import usersCrudSliceReducer from './usersCrudSlice'

export const store=configureStore({
    reducer:{
        users:usersCrudSliceReducer
    }
}) 