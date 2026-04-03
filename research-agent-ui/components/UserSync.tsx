"use client";

import { useEffect, useRef } from "react";
import useAuthAPIActions from "@/hooks/useAuthAPIActions";

export default function UserSync({ 
  user 
}: { 
  user: { name?: string | null, email?: string | null } 
}) {
  const { storeUserDetails } = useAuthAPIActions();
  const syncedRef = useRef(false);

  useEffect(() => {
    if (user?.email && !syncedRef.current) {
      syncedRef.current = true;
      storeUserDetails({
        email: user.email,
        name: user.name || "",
      }).catch((err) => {
        console.error("Failed to sync user details:", err);
        syncedRef.current = false;
      });
    }
  }, [user, storeUserDetails]);

  return null;
}
