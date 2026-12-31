import type {
  CurrentUserResponse,
  MessageResponse,
  User,
  UserListResponse,
  UserLoginInput,
  UserLoginResponse,
  UserResponse,
} from "../../types";
import baseApi from "./base-api";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUsers: build.query<UserListResponse, void>({
      query: () => {
        const url = "users";

        return {
          url,
        };
      },
      providesTags: ["users"],
    }),

    getUser: build.query<UserResponse, string>({
      query: (id) => {
        const url = `users/${id}`;

        return {
          url,
        };
      },
      providesTags: ["user"],
    }),

    getCurrentUser: build.query<CurrentUserResponse, void>({
      query: () => {
        const url = "users/me";

        return {
          url,
        };
      },
      // A 401 just means "not signed in", so don't retry it
      extraOptions: { maxRetries: 0 },
      providesTags: ["user"],
    }),

    postUsers: build.mutation<UserResponse, User>({
      query: (userInput) => {
        const url = "/users";

        return {
          url,
          method: "POST",
          body: userInput,
        };
      },
      invalidatesTags: ["users"],
    }),

    postUsersLogin: build.mutation<UserLoginResponse, UserLoginInput>({
      query: (userLoginInput) => {
        const url = "/users/login";

        return {
          url,
          method: "POST",
          body: userLoginInput,
        };
      },
      invalidatesTags: ["user", "bookings"],
    }),

    logout: build.mutation<MessageResponse, void>({
      query: () => {
        const url = "/users/logout";

        return {
          url,
          method: "POST",
        };
      },
      extraOptions: { maxRetries: 0 },
      invalidatesTags: ["user", "bookings"],
    }),

    updateUsers: build.mutation<UserResponse, { id: string; userInput: User }>({
      query: ({ id, userInput }) => {
        const url = `users/${id}`;

        return {
          url,
          method: "PUT",
          body: userInput,
        };
      },
      invalidatesTags: ["users"],
    }),

    deleteUser: build.mutation<UserResponse, number>({
      query: (id) => {
        const url = `users/${id}`;

        return {
          url,
          method: "DELETE",
        };
      },
      invalidatesTags: ["users"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetCurrentUserQuery,
  useLazyGetUserQuery,
  usePostUsersMutation,
  useUpdateUsersMutation,
  useDeleteUserMutation,
  usePostUsersLoginMutation,
  useLogoutMutation,
} = userApi;
