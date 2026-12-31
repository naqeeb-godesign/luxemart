"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { formatDate, plural } from "@/lib/format";
import { cn, createId } from "@/lib/utils";
import { reviewSchema } from "@/lib/validation/schemas";
import { useReviewStore } from "@/stores";
import type { Review } from "@/types";
import { Stars } from "./stars";

function ReviewForm({ productId, onDone }: { productId: string; onDone: () => void }) {
  const { register, control, handleSubmit, formState: { errors } } = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { author: "", rating: 0, title: "", body: "" },
  });
  const submit = handleSubmit((values) => {
    useReviewStore.getState().add({ ...values, id: createId("rev"), productId, createdAt: new Date().toISOString() });
    toast.success("Thank you, your review is live");
    onDone();
  });
  return (
    <form onSubmit={submit} noValidate className="mb-10 grid max-w-xl gap-5 bg-ivory p-6 [&_input:not([type=radio])]:bg-white [&_textarea]:bg-white">
      <Controller
        control={control}
        name="rating"
        render={({ field }) => (
          <fieldset>
            <legend className="text-sm font-medium">Your rating</legend>
            <div className="mt-1 -ml-2.5 flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="grid size-11 cursor-pointer place-items-center has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                  <input type="radio" name="rating" value={n} checked={field.value === n} onChange={() => field.onChange(n)} className="sr-only" />
                  <span className="sr-only">{plural(n, "star")}</span>
                  <Star className={cn("size-6", n <= field.value ? "fill-gold text-gold" : "text-input")} strokeWidth={1.4} />
                </label>
              ))}
            </div>
            {errors.rating && <p role="alert" className="text-sm text-destructive">{errors.rating.message}</p>}
          </fieldset>
        )}
      />
      <TextField label="Your name" autoComplete="name" error={errors.author?.message} {...register("author")} />
      <TextField label="Title" error={errors.title?.message} {...register("title")} />
      <TextareaField label="Review" error={errors.body?.message} {...register("body")} />
      <Button type="submit" className="justify-self-start">Post review</Button>
    </form>
  );
}

export function ProductReviews({ productId, reviews }: { productId: string; reviews: Review[] }) {
  const [writing, setWriting] = useState(false);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  return (
    <section id="reviews" className="border-t">
      <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="display text-4xl">Reviews</h2>
          {reviews.length > 0 && <p className="mt-4 flex items-center gap-3 text-sm"><Stars rating={average} /> {average.toFixed(1)} from {plural(reviews.length, "review")}</p>}
          {!writing && <Button variant="outline" className="mt-6" onClick={() => setWriting(true)}>Write a review</Button>}
        </div>
        <div>
          {writing && <ReviewForm productId={productId} onDone={() => setWriting(false)} />}
          {!reviews.length && !writing && <p className="text-muted-foreground">No reviews yet. Yours could be the first.</p>}
          <ul className="divide-y">
            {reviews.map((review) => (
              <li key={review.id} className="py-7 first:pt-0">
                <Stars rating={review.rating} />
                <h3 className="mt-2 font-serif text-xl">{review.title}</h3>
                <p className="mt-2 max-w-prose text-muted-foreground">{review.body}</p>
                <p className="mt-3 text-sm">{review.author}, <time dateTime={review.createdAt}>{formatDate(review.createdAt)}</time></p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
