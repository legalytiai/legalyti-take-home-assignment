import { ChallengeStart } from "@/components/ChallengeStart";
import { readCollection } from "@/lib/store";
import type { Firm, RoleDefinition, User } from "@/lib/types";

export default function OnboardingPage() {
  const firms = readCollection<Firm>("firms");
  const users = readCollection<User>("users");
  const roles = readCollection<RoleDefinition>("onboarding/roles");

  return (
    <ChallengeStart
      title="Firm onboarding"
      subtitle="A new firm, its staff and its clients start here."
      slug="02-firm-onboarding"
      pageFile="src/app/onboarding/page.tsx"
      startAs="In the top bar, set “Test as” to “Signed out (new visitor)”."
      seed={[
        { label: "Firms already set up", value: String(firms.length) },
        { label: "People in those firms", value: String(users.length) },
        { label: "Roles", value: String(roles.length) },
      ]}
    />
  );
}
