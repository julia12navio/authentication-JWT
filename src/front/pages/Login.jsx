import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api";

export const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await login({ email, password }, navigate);
        } catch (err) {
            setError("Credenciales inválidas o fallo de red.");
            console.error(err);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Login</h2>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
                        <div className="form-group mb-3">
                            <label htmlFor="email">Correo electrónico</label>
                            <input
                                type="email"
                                id="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tucorreo@ejemplo.com"
                                required
                            />
                        </div>

                        <div className="form-group mb-3">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            Entrar
                        </button>

                        <div className="text-center mt-3">
                            <small>
                                ¿No tienes cuenta? <Link to="/signup">Regístrate</Link>
                            </small>
                        </div>
                    </form>

                    {error && <p className="text-danger mt-3">{error}</p>}
                </div>
            </div>
        </div>
    );
};
