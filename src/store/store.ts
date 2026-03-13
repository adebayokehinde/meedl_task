
import { configureStore } from "@reduxjs/toolkit";
import { programsApi } from "./programsApi";

export const store = configureStore({
  reducer: {
    [programsApi.reducerPath]: programsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(programsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;