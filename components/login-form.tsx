"use client";

import { useActionState, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { loginAction } from '@/app/login/actions';

const initialState: { error?: string } = {};

export function LoginForm() {
  const searchParams = useSearchParams();
  const [inactiveMessage, setInactiveMessage] = useState('');
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  useEffect(() => {
    setInactiveMessage(searchParams.get('inactive') ? 'Tu acceso se encuentra desactivado.' : '');
  }, [searchParams]);

  return (
    <form className="space-y-4" action={formAction}>
      <div className="space-y-2">
        <label className="label" htmlFor="identifier">RUT o usuario interno</label>
        <input
          autoComplete="username"
          className="input"
          id="identifier"
          name="identifier"
          placeholder="Ejemplo: 12.345.678-5 o admin"
        />
        <p className="muted text-xs">Si escribes tu RUT con puntos o guion, el sistema lo ajusta solo.</p>
      </div>

      <div className="space-y-2">
        <label className="label" htmlFor="password">Contraseña</label>
        <input
          autoComplete="current-password"
          className="input"
          id="password"
          name="password"
          placeholder="••••••••"
          type="password"
        />
      </div>

      {inactiveMessage ? <p className="text-sm text-rose-300">{inactiveMessage}</p> : null}
      {state?.error ? <p className="text-sm text-rose-300">{state.error}</p> : null}

      <button className="btn btn-primary w-full" disabled={pending} type="submit">
        {pending ? 'Ingresando...' : 'Ingresar'}
      </button>
    </form>
  );
}
