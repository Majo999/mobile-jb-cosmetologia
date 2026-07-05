import { AxiosError, AxiosRequestConfig } from "axios";
import { http } from "./http";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const fetcher = <T>(params?: AxiosRequestConfig<any>) => async (url: string) => {
    try {
        const token = await AsyncStorage.getItem("token")
        const response = await http({
            url, headers: {
                Authorization: `Bearer ${token}`
            }, ...params
        })
        
        return response.data as T;
    } catch (error) {
        // The error property that return useSWR is a exception that throws the fetcher function. Thats why we need to throw an error
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.message ?? error.message);
        }
        else if (error instanceof Error) {
            throw new Error(error.message);
        }
    }
}