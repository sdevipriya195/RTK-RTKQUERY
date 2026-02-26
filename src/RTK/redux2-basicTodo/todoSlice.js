import {createSlice} from '@reduxjs/toolkit'

const todoSlice=createSlice({
    name:'todoList',
    initialState:{
        todo:[]
    },
    reducers:{
        addTodo:(state,action)=>{
            state.todo.push(action.payload)
        },
        removeTodo:(state,action)=>{
            state.todo=state.todo.filter((eachItem,index)=>index!==action.payload)
        }
    }
})
export const {addTodo,removeTodo}=todoSlice.actions
export default todoSlice.reducer