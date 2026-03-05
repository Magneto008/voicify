"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Home() {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <Button
        size="xs"
        onClick={() => {
          toast.success("Hello Saad");
        }}
      >
        Click Me
      </Button>
    </div>
  );
}
