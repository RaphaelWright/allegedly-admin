import Link from "next/link";
import { Wordmark } from "@/components/Brand";
import { Nav } from "@/components/Nav";
import { signOut } from "@/lib/actions";
import { getMe } from "@/lib/api";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { name, openReports } = await getMe();
  return (
    <div className="room">
      <header className="masthead">
        <Link href="/" aria-label="Allegedly records room">
          <Wordmark />
        </Link>
        <p className="plate">Records room</p>
        <form action={signOut}>
          <span>{name ?? "Admin"}</span>
          <button>Sign out</button>
        </form>
      </header>
      <Nav reports={openReports} />
      <main>{children}</main>
    </div>
  );
}
