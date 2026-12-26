import Form from "next/form";
import { Input } from "./ui/input";
import SearchButton from "./SearchButton";

type Props = {
  feature: "customers" | "tickets";
  placeholder: string;
  defaultValue?: string;
};

export default function SearchFeature({
  feature,
  placeholder,
  defaultValue,
}: Props) {
  return (
    <Form
      action={`/${feature}`}
      className="flex gap-2 items-center max-w-xl mx-auto my-5"
    >
      <Input
        name="search"
        type="text"
        placeholder={placeholder}
        defaultValue={defaultValue}
        autoFocus
      />
      <SearchButton />
    </Form>
  );
}
