import { apiSlice } from "#/redux/apiSlice";
import { type BackendInfoResponse } from "./types";
import { setBackendInfo } from "./backendSlice";

export const backendApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getBackendInfo: builder.mutation<BackendInfoResponse, void>({
            query: () => ({
                url: "/actuator/info",
                method: "GET"
            }),

            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;

                    dispatch(setBackendInfo(data));
                } catch {
                    throw Error("Something went wrong during getting the backend info.");
                }
            },

        })
    })
});

export const { useGetBackendInfoMutation } = backendApiSlice;
