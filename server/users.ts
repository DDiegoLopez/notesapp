"use server";

import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";

type AuthActionResult = { success: string } | { error: string };

function getErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || "");
  }
  try {
    return JSON.stringify(error);
  } catch {
    return "Unknown error";
  }
}

export const signInUser = async (
  email: string,
  password: string
): Promise<AuthActionResult> => {
  try {
    await auth.api.signInEmail({
      headers: await headers(),
      body: {
        email,
        password,
      },
    });
    return { success: "Signed in successfully" };
  } catch (error) {
    const message = getErrorMessage(error);
    console.error(error);
    return { error: `Failed to sign in: ${message}` };
  }
};

export const signUp = async (
  email: string,
  password: string,
  name: string
): Promise<AuthActionResult> => {
  try {
    await auth.api.signUpEmail({
      headers: await headers(),
      body: {
        name,
        email,
        password,
      },
    });
    return { success: "Signed up successfully" };
  } catch (error) {
    const message = getErrorMessage(error);
    console.error(error);
    return { error: `Failed to sign up: ${message}` };
  }
};

export const signOut = async (): Promise<AuthActionResult> => {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });
    return { success: "Signed out successfully" };
  } catch (error) {
    const message = getErrorMessage(error);
    console.error(error);
    return { error: `Failed to sign out: ${message}` };
  }
};
