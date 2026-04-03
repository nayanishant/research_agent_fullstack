import { useCallback } from "react";
import apiURL from "@/utils/api";
import { UserDetails, UserResponse } from "@/lib/interface/user.interface";

export const useAuthAPIActions = () => {

    const storeUserDetails = useCallback(async (details: UserDetails): Promise<UserResponse> => {
        try {
            const response = await apiURL.post<UserResponse>("/user", {
                email: details.email,
                name: details.name,
            });
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.error ||
                error?.message ||
                "Failed to store user details";
            throw new Error(message);
        }
    }, []);

    return { storeUserDetails };
};

export default useAuthAPIActions;