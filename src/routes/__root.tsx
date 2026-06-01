import { Outlet, createRootRoute } from "@tanstack/react-router";
import { AppShell } from "../components/AppShell";

export const Route = createRootRoute({
  component: () => <AppShell />,

  // component: () => <div>Hello World</div>,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-6xl font-mono font-bold gradient-text">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
        <a href="/" className="mt-6 inline-block px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Back to dashboard</a>
      </div>
    </div>
  ),
});
