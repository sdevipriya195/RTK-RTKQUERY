import { fetchBaseQuery,createApi } from '@reduxjs/toolkit/query/react';

export const editUserApi=createApi({
  reducerPath:'editUserApi',
  baseQuery:fetchBaseQuery({
    baseUrl:'https://jsonplaceholder.typicode.com/'
  }),
  tagTypes:['Users'],
  endpoints:(builder)=>({
    getUsers:builder.query({
      query:()=>'users',
      providesTags:['Users']
    }),
    editUser:builder.mutation({
      query:({id,...body})=>({
        url:`users/${id}`,
        method:'PUT',
        body:body
      }),
      invalidatesTags:['Users']
    })
  })
})
export const {useGetUsersQuery,useEditUserMutation}=editUserApi