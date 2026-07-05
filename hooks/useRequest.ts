"use client"
import { http } from "../utils/http";
import { useState } from "react";

import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
// import Cookies from "js-cookie";
interface RequestProps<T> extends AxiosRequestConfig {
    cb: (data: T) => void;
}

export function useRequest() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)


    async function request<T>({ cb, ...requestProps }: RequestProps<T>) {
        try {
            setIsLoading(true)
            setError(null)

            const response: AxiosResponse<T> = await http({
                ...requestProps,

                // headers: {
                //     Authorization: `Bearer ${Cookies.get("token")}`
                // },
            })
            
            cb(response.data);


        } catch (error) {

            if (error instanceof AxiosError) {
                setError(error.response?.data?.mensaje ?? error.message)
            }
            else if (error instanceof Error) {
                setError(error.message)
            }

        }
        finally {
            setIsLoading(false)
        }
    }



    return { isLoading, error, request }
}