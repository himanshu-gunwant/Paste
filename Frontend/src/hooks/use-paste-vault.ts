"use client";

import { useSyncExternalStore, useCallback } from "react";

export interface VaultPaste {
  id: string;
  slug?: string;
  title: string | null;
  managementToken: string;
  createdAt: string;
}

const VAULT_STORAGE_KEY = "paste_anon_vault_v1";
const EMPTY_VAULT: VaultPaste[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedParsed: VaultPaste[] = EMPTY_VAULT;

function readVaultSnapshot(): VaultPaste[] {
  if (typeof window === "undefined") return EMPTY_VAULT;
  try {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as VaultPaste[]) : EMPTY_VAULT;
    return cachedParsed;
  } catch {
    return EMPTY_VAULT;
  }
}

function writeVault(updated: VaultPaste[]) {
  const raw = JSON.stringify(updated);
  localStorage.setItem(VAULT_STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedParsed = updated;
  for (const listener of listeners) listener();
}

function subscribeVault(onChange: () => void): () => void {
  listeners.add(onChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === VAULT_STORAGE_KEY || event.key === null) {
      cachedRaw = undefined;
      onChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function usePasteVault() {
  const vault = useSyncExternalStore(
    subscribeVault,
    readVaultSnapshot,
    () => EMPTY_VAULT
  );

  const savePaste = useCallback((item: VaultPaste) => {
    try {
      const current = readVaultSnapshot();
      const updated = [item, ...current.filter((p) => p.id !== item.id)];
      writeVault(updated);
    } catch {
      // ignore storage errors
    }
  }, []);

  const removePaste = useCallback((id: string) => {
    try {
      const current = readVaultSnapshot();
      const updated = current.filter((p) => p.id !== id);
      writeVault(updated);
    } catch {
      // ignore
    }
  }, []);

  const getManagementToken = useCallback((id: string): string | undefined => {
    if (typeof window !== "undefined") {
      try {
        const list = readVaultSnapshot();
        const item = list.find((p) => p.id === id || p.slug === id);
        if (item?.managementToken) return item.managementToken;
      } catch {
        // ignore
      }
    }
    return undefined;
  }, []);

  return {
    vault,
    savePaste,
    removePaste,
    getManagementToken,
    getToken: getManagementToken,
  };
}
