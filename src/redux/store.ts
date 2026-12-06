import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./apiSlice";
import authReducer from "./auth/authSlice";
import partyReducer from "./party/partySlice";
import spotifyReducer from "./spotify/spotifySlice";

const DEBUG = Boolean(import.meta.env.VITE_DEBUG.toLowerCase() === "true");

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    party: partyReducer,
    spotify: spotifyReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: DEBUG
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
