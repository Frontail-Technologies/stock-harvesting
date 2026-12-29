import Link from "next/link";
import { cn } from "@/utils/cn";

type LandingOpenWorkspaceLinkProps = {
  className?: string;
};

export function LandingOpenWorkspaceLink({
  className = "landing-btn-primary landing-btn-lg gap-2 inline-flex items-center",
}: LandingOpenWorkspaceLinkProps) {
  return (
    <>
      <Link href="/login" className={cn(className, "signed-in:hidden")}>
        Create free account
      </Link>
      <Link
        href="/dashboard"
        className={cn(className, "hidden signed-in:inline-flex")}
      >
        Open dashboard
      </Link>
    </>
  );
}
