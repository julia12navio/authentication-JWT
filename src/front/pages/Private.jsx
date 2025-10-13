import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { privateData } from "../services/api";

export const Private = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        (async () => {
            try {
                const resp = await privateData(); // { user_id, email }
                setData(resp);
            } catch (err) {
                setError("No se pudo acceder a la ruta privada.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [navigate]);

    if (loading) {
        return (
            <div className="container mt-5">
                <p>Cargando datos privados…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>
                <button className="btn btn-secondary mt-2" onClick={handleLogout}>
                    Volver a iniciar sesión
                </button>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Zona privada</h2>
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>

            <div className="card p-4 shadow-sm">
                <p className="mb-1"><strong>ID de usuario:</strong> {data?.user_id}</p>
                <p className="mb-0"><strong>Email:</strong> {data?.email}</p>
            </div>
        </div>
    );
};
