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
      briefPath="challenges/02-firm-onboarding/BRIEF.md"
      references={[
        {
          src: "/reference/02-firm-onboarding/01-firm-setup.png",
          caption: "One step of the admin's firm setup.",
        },
        {
          src: "/reference/02-firm-onboarding/02-invite-team.png",
          caption: "The admin inviting the team, with the state of each invite.",
        },
      ]}
      seed={[
        { label: "Existing firms", value: String(firms.length) },
        { label: "Existing users", value: String(users.length) },
        { label: "Roles", value: String(roles.length) },
      ]}
    />
  );
}
