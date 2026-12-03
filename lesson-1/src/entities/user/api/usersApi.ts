import type { User } from '../model/types';
import { baseApi } from 'shared/api';

export const usersApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getUsers: build.query<User[], void>({
            query: () => 'users',
            transformResponse: (response: { users: User[] }) => response.users,
            providesTags: ['Users'],
        })
    }),
});

export const { useGetUsersQuery } = usersApi;