import {configureStore} from "@reduxjs/toolkit";
import {apiCategory} from "../services/apiCategory";
import { apiAccount } from "../services/apiAccount";

export const store = configureStore({
    reducer: {
        [apiCategory.reducerPath]: apiCategory.reducer,
        [apiAccount.reducerPath]: apiAccount.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiAccount.middleware)
});

