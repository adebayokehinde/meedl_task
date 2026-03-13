import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Program {
  id: number;
  myId: string;
  title: string;
  description: string;
  trainees: number;
  duration: string;
  cohorts: number;
}

export const programsApi = createApi({
  reducerPath: "programsApi",
    baseQuery: fetchBaseQuery({
      baseUrl: process.env.NEXT_PUBLIC_API_URL 
    }),
  endpoints: (builder) => ({
    getPrograms: builder.query<Program[], void>({
      query: () => "/posts",
      transformResponse: (response: any[]) =>
        response.map((post, index) => ({
          id: post.id,
          myId: `program-${index + 1}`, 
          title: post.title,
          description: post.body,
          trainees: Math.floor(Math.random() * 50) + 10,
          duration: `${Math.floor(Math.random() * 6) + 1} months`,
          cohorts: Math.floor(Math.random() * 5) + 1,
        })),
    }),
  }),
});

export const { useGetProgramsQuery } = programsApi;