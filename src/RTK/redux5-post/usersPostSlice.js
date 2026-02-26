import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export const postUsers=createAsyncThunk('users/postUsers',async(userData,{rejectWithValue})=>{
    try{
    const response=await fetch('https://jsonplaceholder.typicode.com/users',{
        method:'POST',
        headers:{
            'content-type':'application/json',
        },
        body:JSON.stringify(userData)
    })
    if (!response.ok){
        throw new Error ('data not found')
    }
    return await response.json()
    }
    catch(error){
        return rejectWithValue(error.message)
    }

})

const usersPostSlice=createSlice({
    name:'users',
    initialState:{
        users:[],
        loading:false,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(postUsers.pending,(state)=>{
            state.loading=true
        })
        .addCase(postUsers.fulfilled,(state,action)=>{
            state.loading=false
            state.users.push(action.payload)
           })
        .addCase(postUsers.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
        })
    }
})
export default usersPostSlice.reducer