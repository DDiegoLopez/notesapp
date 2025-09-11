"use client";

import { signOut } from "@/server/users";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  const logout = async () => {
    await signOut();
    router.push("/");
  };
  return (
    <div>
      <Button variant="outline" onClick={logout}>
        Logout
      </Button>
    </div>
  );
}
