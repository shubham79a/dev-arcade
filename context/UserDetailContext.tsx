"use client"

import { createContext, useContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { UserDetail } from "@/types/course";

export type UserDetailContextValue = {
    userDetail: UserDetail | null;
    setUserDetail: Dispatch<SetStateAction<UserDetail | null>>;
    refreshUserDetail: () => Promise<void>;
};

export const UserDetailContext = createContext<UserDetailContextValue>({
    userDetail: null,
    setUserDetail: () => { },
    refreshUserDetail: async () => { },
});

export const useUserDetail = () => useContext(UserDetailContext);
