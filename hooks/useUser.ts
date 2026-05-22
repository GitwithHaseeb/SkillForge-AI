"use client";

import { useCallback, useEffect } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { generateUserId } from "@/lib/utils";
import type { LocalUserState } from "@/types";
import { useLocalStorage } from "./useLocalStorage";

const defaultUser: LocalUserState = {
  userId: "",
  displayName: "Learner",
};

export function useUser() {
  const [user, setUser, isHydrated] = useLocalStorage<LocalUserState>(
    STORAGE_KEYS.user,
    defaultUser
  );

  useEffect(() => {
    if (!isHydrated || user.userId) return;
    setUser({
      userId: generateUserId(),
      displayName: "Learner",
    });
  }, [isHydrated, user.userId, setUser]);

  const ensureUser = useCallback((): string => {
    if (user.userId) return user.userId;
    const newUser: LocalUserState = {
      userId: generateUserId(),
      displayName: "Learner",
    };
    setUser(newUser);
    return newUser.userId;
  }, [user.userId, setUser]);

  return { user, setUser, isHydrated, ensureUser, userId: user.userId };
}
