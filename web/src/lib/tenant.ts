import { cache } from "react";
import { query } from "./db";
import type { Session } from "next-auth";
import type { Papel } from "@/auth.config";
import { MODULOS_OPT_IN, modulosDesligadosSql } from "./modulos";

export type { Papel };

export type EmpresaOpt = {
  app_key: string;
  apelido: string;
  razao_social: string | null;
  modulos_desativados?: string[] | null;
};

export type Tenant = {
  userId: string;
  nome: string;
  email: string;
  papel: Papel;
  allowedKeys: string[];
  selectedKeys: string[];
  empresas: EmpresaOpt[];
  canPickEmpresa: boolean;
  // Módulos desligados em alguma das empresas selecionadas (consolidado esconde).
  modulosDesativados: string[];
};

function isStaff(papel: Papel) {
  return papel === "desenvolvedor" || papel === "admin" || papel === "interno";
}

const loadFromAplicativo = cache(async function loadFromAplicativo(userId: string, papel: Papel): Promise<EmpresaOpt[]> {
  try {
    if (isStaff(papel)) {
      return query<EmpresaOpt>(
        `SELECT a.app_key, a.apelido, a.razao_social_cache AS razao_social,
                ${modulosDesligadosSql("a", "$1")} AS modulos_desativados
         FROM ops.aplicativo a
         WHERE a.ativo = true
         ORDER BY a.apelido, a.id`,
        [MODULOS_OPT_IN]
      );
    }
    return query<EmpresaOpt>(
      `SELECT a.app_key, a.apelido, a.razao_social_cache AS razao_social,
              ${modulosDesligadosSql("a", "$2")} AS modulos_desativados
       FROM ops.aplicativo a
       JOIN auth.usuario_aplicativo ua ON ua.aplicativo_id = a.id
       WHERE ua.usuario_id = $1 AND a.ativo = true
       ORDER BY a.apelido, a.id`,
      [Number(userId), MODULOS_OPT_IN]
    );
  } catch {
    return [];
  }
});

const loadFromDimEmpresa = cache(async function loadFromDimEmpresa(): Promise<EmpresaOpt[]> {
  try {
    return query<EmpresaOpt>(
      `SELECT app_key,
              COALESCE(nome_fantasia, razao_social, app_key) AS apelido,
              razao_social
       FROM dim.empresa
       ORDER BY id`
    );
  } catch {
    return [];
  }
});

export async function resolveTenant(session: Session, empresaParam?: string | null): Promise<Tenant> {
  const user = session.user;
  const papel = (user.papel || "cliente") as Papel;
  const userId = String(user.id);
  let empresas = await loadFromAplicativo(userId, papel);
  if (!empresas.length && isStaff(papel)) {
    empresas = await loadFromDimEmpresa();
  }

  const allowedKeys = empresas.map((e) => e.app_key);
  const canPickEmpresa = allowedKeys.length > 1;
  let selectedKeys = allowedKeys;

  if (empresaParam && empresaParam !== "todas" && allowedKeys.includes(empresaParam)) {
    selectedKeys = [empresaParam];
  } else if (!canPickEmpresa) {
    selectedKeys = allowedKeys;
  }

  const modulosDesativados = [
    ...new Set(
      empresas
        .filter((e) => selectedKeys.includes(e.app_key))
        .flatMap((e) => e.modulos_desativados ?? [])
    ),
  ];

  return {
    userId,
    nome: user.name || user.email || "Usuário",
    email: user.email || "",
    papel,
    allowedKeys,
    selectedKeys,
    empresas,
    canPickEmpresa,
    modulosDesativados,
  };
}

export function tenantLabel(tenant: Tenant): string {
  if (!tenant.selectedKeys.length) return "Nenhuma empresa liberada";
  if (tenant.selectedKeys.length === 1) {
    const hit = tenant.empresas.find((e) => e.app_key === tenant.selectedKeys[0]);
    return hit?.apelido || hit?.razao_social || "Omie";
  }
  return `Consolidado (${tenant.selectedKeys.length})`;
}

export function empresaFromHeaders(urlHeader: string | null): string | undefined {
  if (!urlHeader) return undefined;
  try {
    const u = new URL(urlHeader);
    const v = u.searchParams.get("empresa");
    if (!v || v === "todas") return undefined;
    return v;
  } catch {
    return undefined;
  }
}

// Nome das empresas selecionadas, para títulos de relatórios exportados.
export function rotuloEmpresas(tenant: Tenant): string {
  const sel = tenant.empresas.filter((e) => tenant.selectedKeys.includes(e.app_key));
  if (sel.length === 1) return sel[0]!.apelido;
  if (sel.length > 1 && sel.length === tenant.empresas.length) return `Consolidado (${sel.length} empresas)`;
  if (sel.length > 1) return sel.map((e) => e.apelido).join(", ");
  return "";
}
