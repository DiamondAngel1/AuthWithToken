import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../utils/createBaseQuery";

export interface RegisterRequest {
    email: string;
    firstName: string;
    secondName: string;
    photo: string;
    phone: string;
    password: string;
    confirmPassword: string;
}

export interface ProfileResponse {
    email: string;
    userName: string;
    firstName: string;
    secondName: string;
    photo: string;
    phone: string;
}

export const apiAccount = createApi({
    reducerPath: "apiAccount",
    baseQuery: createBaseQuery("Account"),
    endpoints: (builder) => ({
        register: builder.mutation<{ token: string }, RegisterRequest>({
            query: (body) => ({
                url: "register",
                method: "POST",
                body,
            }),
        }),
        getProfile: builder.query<ProfileResponse, void>({
            query: () => ({
                url: "profile",
                method: "GET",
            }),
        }),
    }),
});

export const { useRegisterMutation, useGetProfileQuery } = apiAccount;
