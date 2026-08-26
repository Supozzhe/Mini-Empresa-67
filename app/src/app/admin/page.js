"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/*
 * /admin — Ruta Pública Desactivada
 *
 * Esta ruta ya no tiene panel de administración.
 * Cualquier visitante que intente acceder será redirigido
 * automáticamente a la página principal.
 *
 * El panel real se encuentra en una ruta secreta
 * que solo el administrador conoce.
 */
export default function AdminRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg-primary)",
      color: "var(--text-muted)",
      fontSize: "0.9rem",
    }}>
      Redirigiendo...
    </div>
  );
}
