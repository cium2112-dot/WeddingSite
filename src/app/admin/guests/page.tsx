import { getAllHouseholds } from "@/lib/admin-stats";
import { GuestManager } from "@/components/admin/GuestManager";

export const dynamic = "force-dynamic";

export default async function AdminGuestsPage() {
  const households = await getAllHouseholds();
  return <GuestManager households={households} />;
}
