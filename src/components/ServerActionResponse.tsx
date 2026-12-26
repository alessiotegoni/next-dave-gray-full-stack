import { UseActionHookReturn } from "next-safe-action/hooks";
import { ReactNode } from "react";

const MessageBox = ({
  type,
  content,
}: {
  type: "success" | "error";
  content: ReactNode;
}) => (
  <div
    className={`bg-accent px-4 py-2 my-2 rounded-lg flex items-center gap-3 ${
      type === "error" ? "text-rose-500" : ""
    }`}
  >
    {type === "success" ? "✅" : "⛔"} {content}
  </div>
);

type Props = {
  result: {
    data?: {
      message?: string;
    };
    serverError?: string;
    validationErrors?: Record<string, string[] | undefined>;
  };
};

export default function ServerActionResponse({ result }: Props) {
  const { data, serverError, validationErrors } = result;

  return (
    <>
      {data?.message && (
        <MessageBox type="success" content={`Success: ${data.message}`} />
      )}
      {serverError && <MessageBox type="error" content={serverError} />}
      {validationErrors && (
        <MessageBox
          type="error"
          content={Object.keys(validationErrors).map((key) => (
            <p key={key}>
              {key}: {validationErrors[key as keyof typeof validationErrors]}
            </p>
          ))}
        />
      )}
    </>
  );
}
