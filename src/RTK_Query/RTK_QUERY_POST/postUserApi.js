import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { createApi } from '@reduxjs/toolkit/query/react'

export const postUserApi=createApi({
  reducerPath:'postUserApi',
  baseQuery:fetchBaseQuery({
    baseUrl:'https://jsonplaceholder.typicode.com/'
  }),
  endpoints:(builder)=>({
    getUsers:builder.query({
      query:()=>'users'
    }),
    postUser:builder.mutation({
      query:(newData)=>({
        url:'users',
        method:'POST',
        body:newData,
      })
    })
  })
})
export const {useGetUsersQuery,usePostUserMutation}=postUserApi