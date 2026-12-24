"use client";

import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebunce } from "@/hooks/debounce.hook";
import type { ScheduleParams, ScheduleStatus } from "@/types";
import { Search } from "lucide-react";
import { Suspense, useState } from "react";
import ScheduleCreateDialog from "./schedule-create-dialog";
import ScheduleListLoading from "./schedule-list-loading";
import ScheduleTable from "./schedule-table";

const statuses: ["ALL" | ScheduleStatus, string][] = [
  ["ALL", "All"],
  ["DRAFT", "Draft"],
  ["PUBLISHED", "Published"],
];

export default function ScheduleList({
  isAdmin = false,
}: {
  isAdmin?: boolean;
}) {
  const [tab, setTab] = useState<"ALL" | ScheduleStatus>("ALL");
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebunce(searchInput, 400);

  const queryParams: ScheduleParams = {
    page,
    limit: 10,
    sortBy: "startDateTime",
    sortOrder: "desc",
    ...(tab === "ALL" ? {} : { status: tab }),
    ...(isAdmin && debouncedSearch ? { searchTerm: debouncedSearch } : {}),
  };

  return (
    <>
      <div className="my-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <Tabs
            value={tab}
            onValueChange={(value) => {
              setTab(value as "ALL" | ScheduleStatus);
              setPage(1);
            }}
          >
            <TabsList>
              {statuses.map(([value, label]) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {isAdmin && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
                placeholder="Search doctor or specialty..."
                className="pl-9 h-9"
              />
            </div>
          )}
        </div>
        <ScheduleCreateDialog isAdmin={isAdmin} />
      </div>

      <Suspense fallback={<ScheduleListLoading />}>
        <ScheduleTable
          {...queryParams}
          isAdmin={isAdmin}
          onPageChange={setPage}
        />
      </Suspense>
    </>
  );
}
