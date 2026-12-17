import SectionCard from "@/components/core/SectionCard";
import { activityDate, activityTitle } from "@/features/people/keystonePeople";
import { usePersonActivitiesQuery } from "@/generated/graphql";

/**
 * Where the contact came from: each Keystone site form they sent (with their
 * message) and their newsletter sign-up, newest first. Hidden when there is
 * none
 */
const ContactSources = ({ personId }: { personId: string }) => {
  const { data } = usePersonActivitiesQuery(
    { personId },
    { enabled: !!personId },
  );
  const activities = (data?.personActivities?.nodes ?? []).flatMap((node) =>
    node ? [node] : [],
  );

  if (activities.length === 0) return null;

  return (
    <SectionCard title="Where they came from" flush>
      <ul className="divide-y divide-border">
        {activities.map((activity) => (
          <li key={activity.rowId} className="space-y-1 px-4 py-3 sm:px-5">
            <p className="text-sm">
              <span className="font-medium">{activityTitle(activity)}</span>
              <span className="text-muted-foreground">
                , {activityDate(activity.occurredAt)}
              </span>
            </p>
            {activity.message && (
              <p className="text-sm whitespace-pre-wrap text-muted-foreground">
                {activity.message}
              </p>
            )}
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export default ContactSources;
