"use client";

import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Checkbox } from "@/components/ui/checkbox";

type Props<T> = {
  fieldTitle: string;
  nameInSchema: keyof T & string;
  message: string;
  disabled?: boolean
};

export function CheckboxWithLabel<T>({
  fieldTitle,
  nameInSchema,
  message,
  disabled = false
}: Props<T>) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={nameInSchema}
      render={({ field }) => (
        <FormItem className="w-full flex items-center gap-2 mt-2">
          <FormLabel className="flex items-center gap-6 cursor-pointer">
            <p className="text-base">{fieldTitle}</p>

            <div className="flex items-center gap-2 !mt-0">
              <FormControl>
                <Checkbox
                  {...field}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={disabled}
                />
              </FormControl>
              {message}
            </div>
          </FormLabel>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
