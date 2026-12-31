"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { settingsSchema, type SettingsValues } from "@/lib/validation/schemas";
import { resetDemoData } from "@/services/admin";
import { useSettingsStore } from "@/stores";
import type { StoreSettings } from "@/types";
import { AdminPageHeader, Panel } from "../admin-page";
import { attempt } from "../save";
import { MoneySection, PromotionSection, StoreSection } from "./settings-sections";

const toForm = (settings: StoreSettings): SettingsValues => ({ ...settings, announcements: settings.announcements.map((text) => ({ text })) });

function SettingsForm({ settings }: { settings: StoreSettings }) {
  const form = useForm<SettingsValues>({ resolver: zodResolver(settingsSchema), defaultValues: toForm(settings) });
  const submit = form.handleSubmit(
    (values) => {
      if (attempt(() => useSettingsStore.getState().patch({ ...values, announcements: values.announcements.map((a) => a.text) }), "Settings saved")) form.reset(values);
    },
    () => { toast.error("Some settings need fixing. They're marked in the form."); },
  );
  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate>
        <AdminPageHeader title="Settings" actions={<Button type="submit" disabled={!form.formState.isDirty}>Save settings</Button>} />
        <div className="max-w-3xl space-y-5"><StoreSection /><MoneySection /><PromotionSection /></div>
      </form>
    </FormProvider>
  );
}

export function SettingsView() {
  const settings = useSettingsStore((state) => state.value);
  const [confirming, setConfirming] = useState(false);
  const [version, setVersion] = useState(0);
  return (
    <>
      <SettingsForm key={version} settings={settings} />
      <Panel title="Reset demo data" className="mt-5 max-w-3xl">
        <p className="mb-5 text-sm text-muted-foreground">Puts products, orders, customers, discounts and settings back to how they started, and empties the bag and wishlist.</p>
        <Button variant="destructive" onClick={() => setConfirming(true)}>Reset demo data</Button>
      </Panel>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Reset all demo data?"
        text="Every change made in this browser will be lost, including orders and products you added. This can't be undone."
        confirmLabel="Reset everything"
        onConfirm={() => { attempt(resetDemoData, "Demo data reset"); setVersion(version + 1); }}
      />
    </>
  );
}
