import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export const fetchUsers=createAsyncThunk('users/fetchUsers',async()=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/users')
    return await response.json()
})

export const deleteUser=createAsyncThunk('users/deleteUser',async(id)=>{
    const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:'DELETE'
    })
    if (!response.ok){
        throw new Error('data not found')
    }
    return id
})

const usersDeleteSlice=createSlice({
    name:'users',
    initialState:{
        users:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchUsers.pending,(state)=>{
            state.loading=true
        })
        .addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading=false
            state.users=action.payload            
        })
        .addCase(fetchUsers.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
        .addCase(deleteUser.pending,(state)=>{
            state.loading=true
        })
        .addCase(deleteUser.fulfilled,(state,action)=>{
            state.loading=false
            state.users=state.users.filter((user)=>user.id!==action.payload)
        })
        .addCase(deleteUser.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
    },
})
export default usersDeleteSlice.reducer