import { redirect } from "next/navigation";

export default function NotFound() {
  // Redirect to the fallback page for invalid client IDs
  redirect("/client/fallback");
}