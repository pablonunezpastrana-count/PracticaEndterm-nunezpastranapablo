'use client';

import { useContext, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '../../components/AuthContext';
import type { User } from '../../components/AuthContext';
import { API_URL } from '../../lib/products';

type LoginResponse = User & { accessToken: string; refreshToken: string };

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { dispatch } = useContext(AuthContext);
  const router = useRouter();

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      if (!response.ok) {
        const invalidCredentials = response.status === 400 || response.status === 401;
        setError(invalidCredentials
          ? 'Usuario o contraseña incorrectos.'
          : 'No se ha podido iniciar sesión.');
        return;
      }

      const data: LoginResponse = await response.json();
      const user: User = {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
      };

      dispatch({ type: 'LOGIN_SUCCESS', user, token: data.accessToken });
      router.replace('/');
    } catch {
      setError('No se ha podido conectar con DummyJSON.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel login-panel">
      <h1>Iniciar sesión</h1>
      <p className="muted">Entra para editar y eliminar productos.</p>

      <form className="form" onSubmit={login}>
        <label>
          Usuario
          <input
            required
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
        <label>
          Contraseña
          <input
            required
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error && <p className="message error" role="alert">{error}</p>}
        <button type="submit" className="button" disabled={loading}>{loading ? 'Entrando…' : 'Entrar'}</button>
      </form>

      <p className="demo-account">Cuenta de prueba <strong>emilys</strong> / <strong>emilyspass</strong></p>
    </section>
  );
}
