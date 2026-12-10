"use client";

import { Check, Pencil, X } from "lucide-react";
import { useState, useTransition } from "react";
import { HOLDER_NAME_MAX } from "@/lib/cards/holder-name";
import { setHolderName } from "./actions";

const iconButton =
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-45";

/**
 * El nombre que sale impreso en la tarjeta, editable desde la tabla.
 * La tabla vive dentro del formulario de acciones en bulk: por eso aquí no hay <form>
 * y el campo no tiene name (no se manda con "Dar acceso").
 */
export function HolderNameCell({
  cardId,
  cardLabel,
  initial,
}: {
  cardId: string;
  cardLabel: string;
  initial: string | null;
}) {
  const [name, setName] = useState(initial);
  const [draft, setDraft] = useState(initial ?? "");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  function edit() {
    setDraft(name ?? "");
    setError(null);
    setEditing(true);
  }

  function cancel() {
    setError(null);
    setEditing(false);
  }

  function save() {
    startSaving(async () => {
      const result = await setHolderName(cardId, draft);
      if (result.error) {
        setError(result.error);
        return;
      }
      setName(result.name);
      setEditing(false);
    });
  }

  if (!editing) {
    return (
      <button
        type="button"
        onClick={edit}
        className="group inline-flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-md text-left"
        aria-label={name ? `Cambiar el nombre impreso en ${cardLabel}` : `Ponerle nombre a ${cardLabel}`}
      >
        <span className={`truncate ${name ? "font-medium uppercase tracking-wide" : "text-muted"}`}>
          {name ?? "Ponerle nombre"}
        </span>
        <Pencil aria-hidden className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
      </button>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            // Enter guarda este nombre; sin esto mandaría el formulario de la tabla.
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
            if (e.key === "Escape") cancel();
          }}
          maxLength={HOLDER_NAME_MAX}
          autoFocus
          autoComplete="off"
          disabled={saving}
          placeholder="Como en la tarjeta"
          aria-label={`Nombre impreso en ${cardLabel}`}
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-md border border-line-strong bg-paper px-2.5 py-1.5 text-sm uppercase outline-none transition-colors placeholder:normal-case placeholder:text-muted focus:border-accent"
        />
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className={`${iconButton} bg-accent text-accent-ink hover:brightness-110`}
          aria-label={saving ? "Guardando" : "Guardar nombre"}
        >
          <Check aria-hidden className="size-4" />
        </button>
        <button
          type="button"
          onClick={cancel}
          disabled={saving}
          className={`${iconButton} text-muted hover:bg-wash hover:text-ink`}
          aria-label="Cancelar"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
