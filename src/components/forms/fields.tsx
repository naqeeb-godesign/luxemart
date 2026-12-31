"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
  hideLabel?: boolean;
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function FieldFrame({ id, label, error, hint, className, hideLabel, children }: BaseProps & { id: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className={cn(hideLabel && "sr-only")}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>
      ) : (
        hint && <p id={`${id}-hint`} className="text-sm text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

export function TextField({ label, error, hint, className, hideLabel, ...input }: BaseProps & ComponentProps<"input">) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, error, hint, className, hideLabel }}>
      <Input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, error, hint)} {...input} />
    </FieldFrame>
  );
}

export function TextareaField({ label, error, hint, className, hideLabel, ...input }: BaseProps & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <FieldFrame {...{ id, label, error, hint, className, hideLabel }}>
      <Textarea id={id} rows={4} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, error, hint)} {...input} />
    </FieldFrame>
  );
}

interface ControlledProps<T extends FieldValues> extends BaseProps {
  control: Control<T>;
  name: FieldPath<T>;
}

export function SelectField<T extends FieldValues>({ control, name, options, placeholder, ...frame }: ControlledProps<T> & { options: { value: string; label: string }[]; placeholder?: string }) {
  const id = useId();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message;
        return (
          <FieldFrame {...frame} id={id} error={error}>
            <Select value={field.value ?? ""} onValueChange={field.onChange}>
              <SelectTrigger id={id} ref={field.ref} onBlur={field.onBlur} className="w-full" aria-invalid={Boolean(error)} aria-describedby={describedBy(id, error, frame.hint)}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FieldFrame>
        );
      }}
    />
  );
}

export function SwitchField<T extends FieldValues>({ control, name, label, hint, className }: ControlledProps<T>) {
  const id = useId();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className={cn("flex items-start justify-between gap-6", className)}>
          <div>
            <Label htmlFor={id}>{label}</Label>
            {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">{hint}</p>}
          </div>
          <Switch id={id} checked={Boolean(field.value)} onCheckedChange={field.onChange} ref={field.ref} aria-describedby={hint ? `${id}-hint` : undefined} />
        </div>
      )}
    />
  );
}

/** Register options for number inputs: an empty input becomes NaN, or null when optional. */
export const asNumber = { valueAsNumber: true } as const;
export const asOptionalNumber = {
  setValueAs: (value: unknown) => (value === "" || value === null || value === undefined ? null : Number(value)),
};
