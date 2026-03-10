"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { routes } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function CreateOrgForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generatedSlug = useMemo(() => slugify(name), [name]);
  const effectiveSlug = slugEdited ? slug : generatedSlug;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError(null);

    const finalSlug = slugify(effectiveSlug);
    if (!name.trim() || !finalSlug) {
      setError("Name and slug are required");
      setLoading(false);
      return;
    }

    const { error: createError } = await authClient.organization.create({
      name: name.trim(),
      slug: finalSlug,
      keepCurrentActiveOrganization: false,
    });

    if (createError) {
      setError(createError.message || "Failed to create organization");
      setLoading(false);
      return;
    }

    router.replace(routes.home);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create organization</h1>
          <p className="text-sm text-muted-foreground">
            Set up a workspace for your team
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="org-name">Organization name</FieldLabel>
          <Input
            id="org-name"
            placeholder="Acme Inc."
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="org-slug">Slug</FieldLabel>
          <Input
            id="org-slug"
            placeholder="acme-inc"
            required
            value={effectiveSlug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value);
            }}
          />
          <FieldDescription>
            Used in URLs. Only letters, numbers, and dashes are allowed.
          </FieldDescription>
        </Field>

        {error ? <p className="text-sm text-red-500 text-center">{error}</p> : null}

        <Field>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating..." : "Create organization"}
          </Button>
        </Field>

        <FieldDescription className="text-center">
          <Link href={routes.orgSelection} className="underline underline-offset-4">
            Back to organization selection
          </Link>
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
