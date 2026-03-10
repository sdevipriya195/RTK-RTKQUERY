import {configureStore} from '@reduxjs/toolkit';
import { editUserApi } from './editUserApi';

export const store=configureStore({
    reducer:{
        [editUserApi.reducerPath]:editUserApi.reducer
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(editUserApi.middleware)
})