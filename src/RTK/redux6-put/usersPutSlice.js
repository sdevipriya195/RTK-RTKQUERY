import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export const fetchUsers=createAsyncThunk('users/fetchUsers',async()=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/users')
    return await response.json()
})

export const updateUsers=createAsyncThunk('users/updateUsers',
    async({id,name,email})=>{
        const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json',
            },
            body:JSON.stringify({name,email})
        })
        return await response.json()
    }
)

const usersPutSlice=createSlice({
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
            state.error=action.payload.error
        })
        .addCase(updateUsers.fulfilled,(state,action)=>{
            state.loading=false
            const index=state.users.findIndex((user)=>user.id===action.payload.id)
            if (index!==-1){
                state.users[index]=action.payload
            }
        })
    }
})
export default usersPutSlice.reducer