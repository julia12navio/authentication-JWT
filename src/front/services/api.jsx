const API_URL = import.meta.env.VITE_BACKEND_URL 

export const signup = async (data) => {
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: "POST",
            body: JSON.stringify({"email": data.email, "password": data.password}),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("Error en el registro:", error);
    }
};

export const login = async (data, navigate) => {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            body: JSON.stringify({"email": data.email, "password": data.password}),
            headers: {
                "Content-Type": "application/json",
            },
        });
        
        if (!response.ok) {
            throw new Error("Error en el inicio de sesión");
        }

        const result = await response.json();
        const token = result.token;
        sessionStorage.setItem("token", token);
        navigate("/private");
        
    } catch (error) {
        console.error("Error en el inicio de sesión:", error);
    }
};

export const privateData = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
        throw new Error("No hay token disponible");
    }

    try {
        const response = await fetch(`${API_URL}/protected`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error("Error al acceder a la ruta privada");
        }

        const result = await response.json();
        return result;

    } catch (error) {
        console.error("Error en la ruta privada:", error);
    }
};
