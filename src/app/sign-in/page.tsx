"use client";

import { SignInForm } from "@/components/SignInForm";
import { Music } from "lucide-react";
import Image from "next/image";
import { appName, authBackgroundImage } from "@/constants/app";
import { routes } from "@/constants/routes";

export default function SignInPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href={routes.home} className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Music className="size-4" />
            </div>
            {appName}
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <SignInForm />
          </div>
        </div>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src={authBackgroundImage}
          alt="Background"
          fill
          priority
          className="object-contain dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
