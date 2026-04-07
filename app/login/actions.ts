"use server";

import { redirect } from 'next/navigation';

import { createClient } from '@/lib/supabase/server';
import { makeTechnicalEmail, normalizeIdentifier } from '@/lib/rut';

export async function loginAction(_: { error?: string } | undefined, formData: FormData) {
  const rawIdentifier = String(formData.get('identifier') ?? '');
  const password = String(formData.get('password') ?? '');
  const normalized = normalizeIdentifier(rawIdentifier);

  if (!normalized || !password) {
    return { error: 'Debes ingresar tu RUT o usuario interno y la contraseña.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: makeTechnicalEmail(normalized),
    password
  });

  if (error) {
    return { error: error.message || 'No se pudo iniciar sesión.' };
  }

  redirect('/');
}
