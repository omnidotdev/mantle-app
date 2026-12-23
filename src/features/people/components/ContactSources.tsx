import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { activityDate, activityTitle } from "@/features/people/keystonePeople";
import {
  useKeystoneFormMessageQuery,
  usePersonActivitiesQuery,
} from "@/generated/graphql";

interface Activity {
  rowId: string;
  source: string;
  formName?: string | null;
  occurredAt: string;
}

/**
 * The line naming where they came from, e.g. "Contact form on Ada's Bakery,
 * Dec 16, 2026" or "Email signup on Blink, Dec 16, 2026"
 */
const Title = ({
  activity,
  siteName,
}: {
  activity: Activity;
  siteName?: string | null;
}) => (
  <p className="text-sm">
    <span className="font-medium">
      {activityTitle({ ...activity, siteName })}
      {activity.source === "blink.signup" && (
        <>
          {" "}
          on <ProductLink product="blink" />
        </>
      )}
    </span>
    <span className="text-muted-foreground">
      , {activityDate(activity.occurredAt)}
    </span>
  </p>
);

/**
 * A site form message, read live from the site's inbox in Keystone: Mantle
 * keeps only a reference, so a message deleted there reads as deleted here
 */
const FormMessage = ({
  activity,
  organizationId,
}: {
  activity: Activity;
  organizationId: string;
}) => {
  const { data, isLoading } = useKeystoneFormMessageQuery(
    { organizationId, activityId: activity.rowId },
    { enabled: !!organizationId, staleTime: 60_000 },
  );
  const read = data?.keystoneFormMessage;

  return (
    <>
      <Title activity={activity} siteName={read?.siteName} />
      {isLoading ? null : read?.status === "found" ? (
        read.message && (
          <p className="text-sm whitespace-pre-wrap text-muted-foreground">
            {read.message}
          </p>
        )
      ) : read?.status === "deleted" ? (
        <p className="text-sm text-muted-foreground italic">
          This message was deleted from the site's inbox
        </p>
      ) : (
        <p className="text-sm text-muted-foreground italic">
          The message can't be shown right now
        </p>
      )}
    </>
  );
};

/**
 * Where the contact came from: each Keystone site form they sent (with their
 * message, shown from the site's inbox), their newsletter sign-up, and their
 * Blink email signup, newest first. Hidden when there is none
 */
const ContactSources = ({
  personId,
  organizationId,
}: {
  personId: string;
  organizationId: string;
}) => {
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
            {activity.source === "keystone.form" ? (
              <FormMessage
                activity={activity}
                organizationId={organizationId}
              />
            ) : (
              <Title activity={activity} />
            )}
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export default ContactSources;
