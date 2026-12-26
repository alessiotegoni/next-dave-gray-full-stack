"use client";

import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props<T> = {
  fieldTitle: string;
  nameInSchema: keyof T & string;
  data: { id: string; description: string }[];
  disabled?: boolean;
  className?: string;
};

export function SelectWithLabel<T>({
  fieldTitle,
  nameInSchema,
  data,
  disabled = false,
  className = "",
}: Props<T>) {
  const form = useFormContext();
  const defaultTech: string = form.getValues("tech");

  return (
    <FormField
      control={form.control}
      name={nameInSchema}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base" htmlFor={nameInSchema}>
            {fieldTitle}
          </FormLabel>

          <Select
            {...field}
            onValueChange={field.onChange}
            disabled={disabled}
            value={field.value}
          >
            <FormControl>
              <SelectTrigger
                id={nameInSchema}
                className={`w-full max-w-xs disabled:!ring-0 disabled:opacity-75 ${className}`}
                disabled={disabled}
              >
                <SelectValue placeholder="Select" />
              </SelectTrigger>
            </FormControl>

            <SelectContent>
              {data.map((item) => (
                <SelectItem key={`${nameInSchema}_${item.id}`} value={item.id}>
                  {item.description}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
