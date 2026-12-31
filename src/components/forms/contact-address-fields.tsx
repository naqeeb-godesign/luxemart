"use client";

import type { FieldErrors, FieldPath, UseFormRegister } from "react-hook-form";
import type { CheckoutValues, RegisterValues } from "@/lib/validation/schemas";
import { TextField } from "./fields";

/** Contact fields for any form that has them, under an optional prefix. */
export function ContactFields({ register, errors }: { register: UseFormRegister<CheckoutValues>; errors: FieldErrors<CheckoutValues> }) {
  const e = errors.contact;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField label="First name" autoComplete="given-name" error={e?.firstName?.message} {...register("contact.firstName")} />
      <TextField label="Last name" autoComplete="family-name" error={e?.lastName?.message} {...register("contact.lastName")} />
      <TextField label="Email" type="email" autoComplete="email" error={e?.email?.message} {...register("contact.email")} />
      <TextField label="Phone" type="tel" autoComplete="tel" error={e?.phone?.message} {...register("contact.phone")} />
    </div>
  );
}

type AddressForm = Pick<CheckoutValues, "address"> & (CheckoutValues | RegisterValues);

export function AddressFields<T extends AddressForm>({ register, errors }: { register: UseFormRegister<T>; errors?: FieldErrors<CheckoutValues["address"]> }) {
  const field = (name: keyof CheckoutValues["address"]) => register(`address.${name}` as FieldPath<T>);
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField className="sm:col-span-2" label="Address line 1" autoComplete="address-line1" error={errors?.line1?.message} {...field("line1")} />
      <TextField className="sm:col-span-2" label="Address line 2 (optional)" autoComplete="address-line2" {...field("line2")} />
      <TextField label="Town or city" autoComplete="address-level2" error={errors?.city?.message} {...field("city")} />
      <TextField label="County (optional)" autoComplete="address-level1" {...field("county")} />
      <TextField label="Postcode" autoComplete="postal-code" className="sm:max-w-48" error={errors?.postcode?.message} {...field("postcode")} />
    </div>
  );
}
