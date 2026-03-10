import React from 'react'
import { useGetUsersQuery } from './usersGetApi'

const App=()=>{
  const {data,isLoading,error}=useGetUsersQuery()
  if (isLoading) {return <h3>Loading...</h3>}
  if (error) {return <h3>Error:{error}</h3>}
  return(
    <div>
      <h1>Users List</h1>
      {data && data.map((eachUser)=>{
        return(
          <div key={eachUser.id}>
            <p>{eachUser.name}</p>
            <p>{eachUser.email}</p>
            <hr/>
          </div>  
        )
      })}
      
    </div>
  )
}
export default App