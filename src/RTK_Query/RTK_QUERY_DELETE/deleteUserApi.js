import {fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

export const deleteUserApi=createApi({
  reducerPath:'deleteUserApi',
  baseQuery:fetchBaseQuery({
    baseUrl:'https://jsonplaceholder.typicode.com/'
  }),
  endpoints:(builder)=>({
    getUsers:builder.query({
      query:()=>'users'
    }),
    deleteUser:builder.mutation({
      query:(id)=>({
        url:`users/${id}`,
        method:'DELETE'
      })
    })
  })
})
export const {useGetUsersQuery,useDeleteUserMutation}=deleteUserApi