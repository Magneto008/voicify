"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { routes } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldDescription } from "@/components/ui/field";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function OrgSelectionForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();
  const { data: organizations, isPending } = authClient.useListOrganizations();
  const { data: activeOrganization } = authClient.useActiveOrganization();
  const [loadingOrgId, setLoadingOrgId] = useState<string | null>(null);
  const [editingOrgId, setEditingOrgId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [savingOrgId, setSavingOrgId] = useState<string | null>(null);
  const [deleteOrgId, setDeleteOrgId] = useState<string | null>(null);
  const [deletingOrgId, setDeletingOrgId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function selectOrg(id: string) {
    setError(null);
    setLoadingOrgId(id);

    const { error: setActiveError } = await authClient.organization.setActive({
      organizationId: id,
    });

    if (setActiveError) {
      setError(setActiveError.message || "Failed to select organization");
      setLoadingOrgId(null);
      return;
    }

    router.replace(routes.home);
  }

  function startEdit(org: { id: string; name: string; slug: string }) {
    setEditingOrgId(org.id);
    setEditName(org.name);
    setEditSlug(org.slug);
    setError(null);
  }

  function cancelEdit() {
    setEditingOrgId(null);
    setEditName("");
    setEditSlug("");
  }

  async function saveOrg(id: string) {
    const name = editName.trim();
    const slug = slugify(editSlug);

    if (!name || !slug) {
      setError("Organization name and slug are required");
      return;
    }

    setError(null);
    setSavingOrgId(id);

    const { error: updateError } = await authClient.organization.update({
      organizationId: id,
      data: {
        name,
        slug,
      },
    });

    if (updateError) {
      setError(updateError.message || "Failed to update organization");
      setSavingOrgId(null);
      return;
    }

    setSavingOrgId(null);
    cancelEdit();
  }

  async function confirmDelete() {
    if (!deleteOrgId) {
      return;
    }

    setError(null);
    setDeletingOrgId(deleteOrgId);
    const { error: deleteError } = await authClient.organization.delete({
      organizationId: deleteOrgId,
    });

    if (deleteError) {
      setError(deleteError.message || "Failed to delete organization");
      setDeletingOrgId(null);
      return;
    }

    setDeletingOrgId(null);
    setDeleteOrgId(null);
  }

  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Select an organization</h1>
          <p className="text-sm text-muted-foreground">
            Choose which workspace you want to enter
          </p>
        </div>

        {isPending ? (
          <p className="text-sm text-muted-foreground text-center">
            Loading organizations...
          </p>
        ) : !organizations?.length ? (
          <p className="text-sm text-muted-foreground text-center">
            No organizations found.
          </p>
        ) : (
          organizations.map((org) => (
            <Field key={org.id}>
              <div className="space-y-2 rounded-lg border p-2">
                {editingOrgId === org.id ? (
                  <div className="space-y-2">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Organization name"
                      disabled={savingOrgId === org.id}
                    />
                    <Input
                      value={editSlug}
                      onChange={(e) => setEditSlug(e.target.value)}
                      placeholder="organization-slug"
                      disabled={savingOrgId === org.id}
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        disabled={savingOrgId === org.id}
                        onClick={() => saveOrg(org.id)}
                      >
                        {savingOrgId === org.id ? "Saving..." : "Save"}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={savingOrgId === org.id}
                        onClick={cancelEdit}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button
                      type="button"
                      variant={activeOrganization?.id === org.id ? "default" : "outline"}
                      className="w-full justify-start"
                      disabled={loadingOrgId !== null || deletingOrgId !== null}
                      onClick={() => selectOrg(org.id)}
                    >
                      {loadingOrgId === org.id ? "Selecting..." : org.name}
                    </Button>
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        disabled={loadingOrgId !== null || deletingOrgId !== null}
                        onClick={() => startEdit(org)}
                      >
                        <Pencil />
                      </Button>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="destructive"
                        disabled={loadingOrgId !== null || deletingOrgId !== null}
                        onClick={() => setDeleteOrgId(org.id)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Field>
          ))
        )}

        {error ? <p className="text-sm text-red-500 text-center">{error}</p> : null}

        <FieldDescription className="text-center">
          Need a new organization?{" "}
          <Link href={routes.createOrg} className="underline underline-offset-4">
            Create one
          </Link>
        </FieldDescription>
      </FieldGroup>

      <AlertDialog open={deleteOrgId !== null} onOpenChange={(open) => !open && setDeleteOrgId(null)}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete organization?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingOrgId !== null}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deletingOrgId !== null}
              onClick={confirmDelete}
            >
              {deletingOrgId !== null ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}
