import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export const fetchUserbyId=createAsyncThunk(
    'users/fetchUserbyId',async(userId)=>{
        const response=await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        return response.json()
    }
)

const usersSlice=createSlice({
    name:'users',
    initialState:{
        user:null,
        status:'idle',
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchUserbyId.pending,(state)=>
          { state.status='loading'}
        )
        .addCase(fetchUserbyId.fulfilled,(state,action)=>{
            state.status='succeeded';
            state.user=action.payload; }
        )
        .addCase(fetchUserbyId.rejected,(state,action)=>{
            state.status='rejected';
            state.error=action.error.message;
        })
    }
})
export default usersSlice.reducer