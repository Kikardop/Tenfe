'use client';

import Contrasenia_form from "../../../components/contrasenia_form";
import { Suspense } from "react";
export const dynamic = 'force-dynamic'; 


export default function RegistroContrasenia() {
  return (
    <Suspense fallback={<div>Cargando formulario…</div>}>
      <Contrasenia_form />
    </Suspense>
  );
}
