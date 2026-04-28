import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";

export function SiteHeader() {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-lg">
            ⚽
          </div>
          <span className="font-display text-2xl tracking-wider text-foreground">
            KICKOFF<span className="text-primary">26</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className="hover:text-primary transition-colors">
            Home
          </Link>
          <a href="/#fixtures" className="hover:text-primary transition-colors">Fixtures</a>
          <a href="/#groups" className="hover:text-primary transition-colors">Groups</a>
          {user && (
            <Link to="/orders" search={{ payment: undefined }} activeProps={{ className: "text-primary" }} className="hover:text-primary transition-colors">
              My Orders
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-muted-foreground truncate max-w-[150px]">{user.email}</span>
              <button
                onClick={() => signOut()}
                className="rounded-md border border-border bg-card px-4 py-2 text-sm font-bold hover:border-primary transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/auth" className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
