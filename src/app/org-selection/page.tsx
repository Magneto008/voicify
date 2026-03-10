"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Music } from "lucide-react";
import { OrgSelectionForm } from "@/components/OrgSelectionForm";
import { authClient } from "@/lib/auth-client";
import { appName, authBackgroundImage } from "@/constants/app";
import { routes } from "@/constants/routes";

export default function OrgSelectionPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(routes.signIn);
    }
  }, [session?.user, isPending, router]);

  if (isPending || !session?.user) {
    return null;
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <div className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Music className="size-4" />
            </div>
            {appName}
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <OrgSelectionForm />
          </div>
        </div>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src={authBackgroundImage}
          alt="Background"
          fill
          priority
          className="object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
