import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="px-2 w-full flex flex-col justify-center items-center h-dvh">
      <div>
        <h2 className="text-2xl font-bold text-center mb-5">Page Not Found</h2>
        <Image
          className="m-0 rounded-xl"
          src="/images/not-found-img.jpg"
          alt="Page Not Found"
          width={300}
          height={300}
          sizes="300"
          title="Page Not Found"
          priority
        />
      </div>
      <Link href="/tickets" className="mt-2 text-center hover:underline">
        <h3>Go Home</h3>
      </Link>
    </div>
  );
}
