export const FetchData = async (
    endpoint: string,
    options: RequestInit = {}
) => {
    const url = `${import.meta.env.VITE_BACKEND_URI}/${endpoint}`;

    const isFormData = options.body instanceof FormData;

    const headers = {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers
    };    

    let response = await fetch(url, {
        ...options,
        credentials: 'include',
        headers
    });

    if (response.status === 401) {
        response = await fetch(
            `${import.meta.env.VITE_BACKEND_URI}/auth/refreshToken`,
            {
                method:'get',
                credentials: 'include',
                headers
            }
        );

        if (response.ok) {
            response = await fetch(url, {
                ...options,
                credentials: 'include',
                headers
            });
        }

       
    }

    return response;
};