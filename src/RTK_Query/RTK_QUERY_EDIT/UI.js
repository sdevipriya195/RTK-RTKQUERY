import React, { useState } from 'react'
import { useEditUserMutation, useGetUsersQuery } from './editUserApi';

const App=()=>{
  const {data:users,isLoading,error}=useGetUsersQuery();
  const [updateUser]=useEditUserMutation();
  const [editUser,setEditUser]=useState(null)

  const handleChange=(e)=>{
    setEditUser({...editUser,[e.target.name]:e.target.value})
  }
  const handleUpdate=async(user)=>{
    try{
      const res=await updateUser(user).unwrap();
      alert('User updated successfully')
      setEditUser(null)
    }
    catch(err){
      alert('Failed to update user')
    }
  }
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  

  return(
    <div>
      {editUser && (
        <div>
          <input type='text' name='name' value={editUser.name} onChange={handleChange}/>
          <input type='email' name='email' value={editUser.email} onChange={handleChange}/>
          <button onClick={()=>handleUpdate(editUser)}>Update</button>
         </div> 
      )}
      {!editUser && users && users.map((eachUser)=>{
        return(
          <div key={eachUser.id}>
          <p>{eachUser.name}</p>
          <p>{eachUser.email}</p>
          <button onClick={()=>setEditUser(eachUser)}>Edit</button>
        </div>
        )

      })}

    </div>
  )
}
export default App;