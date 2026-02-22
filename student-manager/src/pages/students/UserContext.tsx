import { createContext, useContext } from "react";

export type Role = "teacher" | "student";

export const UserContext = createContext<Role>("student");

export const useUserRole = () => useContext(UserContext);
