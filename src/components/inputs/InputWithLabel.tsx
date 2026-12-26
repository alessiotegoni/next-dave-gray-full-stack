import { ElementType, InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";

interface Props<T>
  extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  fieldTitle: string;
  nameInSchema: keyof T & string;
  className?: string;
  as?: ElementType;
}

export default function InputWithLabel<T>({
  fieldTitle,
  nameInSchema,
  className = "",
  as: Component = Input,
  ...props
}: Props<T>) {
  const form = useFormContext();

  return (
    <FormField
      control={form.control}
      name={nameInSchema}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{fieldTitle}</FormLabel>
          <FormControl>
            <Component
              className={cn(
                `w-full max-w-xs disabled:text-blue-500 dark:disabled:text-green-500 disabled:opacity-75
                read-only:opacity-75 read-only:!ring-0 read-only:cursor-not-allowed`,
                className
              )}
              {...props}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
