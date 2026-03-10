import React, { useState } from 'react'
import { usePostUserMutation } from './postUserApi'

const App=()=>{
  const [postUser,{isLoading,error}]=usePostUserMutation()
  const [user,setUser]=useState({name:'',email:''})

  const handleChange = (e) => {
  setUser({ ...user, [e.target.name]: e.target.value });
}

  const handleSubmit=(e)=>{
    e.preventDefault()
    try{
      const response=postUser(user)
      alert('User added succesfully')
      setUser({name:'',email:''})
    }
    catch(error){
      alert('some error')
    }
  }


  return(
    <div>
      <form>
        <input
        name='name'
        typ='text'
        value={user.name}
        onChange={handleChange}
        />
        <input
        name='email'
        typ='email'
        value={user.email}
        onChange={handleChange}
        />
        <button onClick={handleSubmit}>{isLoading?'Posting Data':'Post data'}</button>
      </form>
      <div>
        {error && <h5>Something is wrong</h5>}
      </div>
    </div>
  )
}
export default App