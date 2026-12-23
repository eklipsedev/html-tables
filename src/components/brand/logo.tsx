import Link from "next/link";
import { cn } from "cn";

export function TableIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#EF4444" />
      <path
        d="M14.8 15.4H21.2V29H14.8V15.4ZM23.7 29H30V15.4H23.7V29ZM30 7H6V13.2H30V7ZM6 29H12.3V15.4H6V29Z"
        fill="white"
      />
    </svg>
  );
}

export function Logo({
  variant = "light",
  size = "default",
  className,
}: {
  variant?: "light" | "dark";
  size?: "default" | "footer";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-3 rounded-md", size === "footer" && "gap-2.5", className)}
    >
      <TableIcon
        className={
          size === "footer" ? "size-8 sm:size-9" : variant === "dark" ? "size-10" : "size-9"
        }
      />
      <span
        className={cn(
          "font-bold tracking-[-0.02em]",
          size === "footer" ? "text-[15px] sm:text-[16px]" : "text-[16px] md:text-[17px]",
          variant === "dark" ? "text-white" : "text-foreground",
        )}
      >
        HTML Tables
      </span>
    </Link>
  );
}
