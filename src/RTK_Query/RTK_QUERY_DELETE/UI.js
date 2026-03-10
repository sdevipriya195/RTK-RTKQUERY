import React, { useEffect, useState } from 'react'
import { useDeleteUserMutation, useGetUsersQuery } from './deleteUserApi'

const App=()=>{
  const {data,isLoading,error}=useGetUsersQuery()
  const deleteUser=useDeleteUserMutation()
  const [users,setUsers]=useState([])

  useEffect(()=>{
    if (data){
      setUsers(data)    
    }
  },[data])

  const handleDelete=async (id)=>{
    const newUsers=users.filter((eu)=>eu.id!==id)
    setUsers(newUsers)
  }

  if (isLoading) return (<h5>Loading...</h5>)
  if (error) return (<h5>Error:{error}</h5>)
  return(
    <div>
      <h1>Users data</h1>
      {users.map((eachUser)=>{
        return(
          <div key={eachUser.id}>
            <p>{eachUser.name}</p>
            <p>{eachUser.email}</p>
            <button onClick={()=>handleDelete(eachUser.id)}>Delete</button>
            <hr/>
          </div>  
        )
      })}
      
    </div>
  )
}
export default App