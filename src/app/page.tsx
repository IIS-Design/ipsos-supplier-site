import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";

export default async function IndexPage() {
  // Reading the session keeps this entry redirect out of the static build cache.
  const user = await getCurrentUser();
  redirect(user ? "/projects/" : "/login/");
}
