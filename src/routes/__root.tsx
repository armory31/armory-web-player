import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/app-shell";
import { LoginForm } from "@/components/LoginForm";
import { useAuth } from "@/hooks/useAuth";
import { FirebaseLibraryProvider } from "@/hooks/useLibrary";
import { Toaster } from "@/components/ui/sonner";
import { Loader2Icon } from "lucide-react";

type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

function RootLayout() {
  const { user, loading } = useAuth();

  return (
    <>
      {loading ? (
        <div className="flex h-screen items-center justify-center">
          <Loader2Icon className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : user ? (
        <FirebaseLibraryProvider>
          <AppShell>
            <Outlet />
          </AppShell>
        </FirebaseLibraryProvider>
      ) : (
        <main className="flex h-screen items-center justify-center px-6">
          <section className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
            <img
              src="/armory-logo.png"
              alt="ARMORY"
              className="size-24 rounded-full shadow-[0_8px_24px_-8px_rgba(212,156,64,0.5)]"
            />
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight">ARMORY</h1>
              <p className="text-sm text-muted-foreground">
                Inicia sesión en tu cuenta de ARMORY para continuar.
              </p>
            </div>
            <LoginForm />
          </section>
        </main>
      )}
      <Toaster />
    </>
  );
}
