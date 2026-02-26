import {configureStore} from '@reduxjs/toolkit'
import usersPutSliceReducer from './usersPutSlice'

export const store=configureStore({
    reducer:{
        users:usersPutSliceReducer
    }
})