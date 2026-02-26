import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'

export const fetchUsers=createAsyncThunk('users/fetchUsers',async()=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/users')
    return await response.json()
})
export const postUsers=createAsyncThunk('users/postUsers',async(userData)=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/users',{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(userData)
    })
    return await response.json()
})
export const updateUser=createAsyncThunk('users/updateUser',async({id,updateData})=>{
    const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:'PUT',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(updateData)
    })
    return await response.json()
})
export const deleteUser=createAsyncThunk('users/deleteUser',async(id)=>{
    const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:'DELETE'
    })
    return id
})

const usersCrudSlice=createSlice({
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
        .addCase(postUsers.pending,(state)=>{
            state.loading=true
        })
        .addCase(postUsers.fulfilled,(state,action)=>{
            state.loading=false
            state.users.push(action.payload)
        })
        .addCase(postUsers.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
        .addCase(updateUser.pending,(state)=>{
            state.loading=true
        })
        .addCase(updateUser.fulfilled,(state,action)=>{
            state.loading=false
            const index=state.users.findIndex((user)=>user.id===action.payload.id)
            if (index!=-1){
                state.users[index]=action.payload
            }
        })
        .addCase(updateUser.rejected,(state,action)=>{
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
export default usersCrudSlice.reducer