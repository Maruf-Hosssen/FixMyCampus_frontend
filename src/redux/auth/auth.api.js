import { baseApi } from "../baseapi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (userInfo) => ({
        url: "/users/auth/login",
        method: "POST",
        body: userInfo,
      }),
      invalidatesTags: ["USER"],
    }),

    // Logout
    logout: builder.mutation({
      query: () => ({
        url: "/users/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["USER"],
    }),

    // Register
    createStaff: builder.mutation({
      query: (userInfo) => ({
        url: "/users/create-staff",
        method: "POST",
        body: userInfo,
      }),
      invalidatesTags: ["USER"],
    }),

    createStudent: builder.mutation({
      query: (userInfo) => ({
        url: "/users/create-student",
        method: "POST",
        body: userInfo,
      }),
      invalidatesTags: ["USER"],
    }),

    // Get all students
    getAllStudents: builder.query({
      query: () => ({
        url: "/users/all-students",
        method: "GET",
      }),
      providesTags: ["USER"],
    }),
    
    // Get all staff
    getAllStaff: builder.query({
      query: () => ({
        url: "/users/all-staffs",
        method: "GET",
      }),
      providesTags: ["USER"],
    }),

    // Delete staff by ID
    deleteById: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["USER"],
    }),

    // Logged-in user
    getMe: builder.query({
      query: () => ({
        url: "/users/me",
        method: "GET",
      }),
      providesTags: ["USER"],
    }),
  }),
});

export const {
  useCreateStaffMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetMeQuery,
  useGetAllStaffQuery,
  useDeleteByIdMutation,
  useCreateStudentMutation,
  useGetAllStudentsQuery,
} = authApi;