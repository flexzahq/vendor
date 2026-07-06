import { useQuery } from "@tanstack/react-query";
import { Bell, Loader2 } from "lucide-react";
import { VendorPageHeader } from "@/components/layout/VendorPageHeader";
import { PageHero } from "@/components/layout/PageHero";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { fetchStaffNotifications, formatTokenTime } from "@/lib/staff";
import { cn } from "@/lib/utils";

export default function Notifications() {
  const { session } = useStaffAuth();
  const doctorCode = session?.doctorCode ?? "";

  const { data: notifications = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["staff-notifications", doctorCode],
    queryFn: () => fetchStaffNotifications(doctorCode),
    enabled: Boolean(doctorCode),
  });

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title="Notifications"
          subtitle={`${notifications.length} messages from Flexza`}
        />

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError ? (
          <p className="text-destructive">
            Could not load notifications.{" "}
            <button type="button" className="underline" onClick={() => void refetch()}>
              Retry
            </button>
          </p>
        ) : (
          <div className="mx-auto max-w-3xl space-y-3">
            {notifications.length === 0 ? (
              <p className="py-12 text-center text-muted-foreground">No notifications yet.</p>
            ) : (
              notifications.map((item, i) => (
                <article
                  key={item.id}
                  className={cn("web-card-interactive flex gap-4 p-5 animate-fade-up")}
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">
                      {item.body}
                    </p>
                    {item.sentAt ? (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {formatTokenTime(item.sentAt)}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
