import { prisma } from "@/lib/prisma";

/** Extra admins can be listed by email in ADMIN_EMAILS (comma separated). */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}

export async function isAdmin(userId: string | null): Promise<boolean> {
  if (!userId) return false;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, isAdmin: true } });
  return Boolean(user && (user.isAdmin || adminEmails().includes(user.email.toLowerCase())));
}
