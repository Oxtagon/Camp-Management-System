"use client";

import { useMemo, useState } from "react";
import { History } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  memberRecords,
  memberSummary,
  type MemberRecord,
  type MemberStatus,
} from "@/lib/data/member";
import type { ClassKey } from "@/lib/data/dashboard";
import { cn } from "@/lib/utils";
import {
  Badge,
  DashboardCard,
  type BadgeTone,
  AvatarInitials,
} from "./ui";
import {
  ExportButton,
  FilterPill,
  Notice,
  PageBottomSpace,
  PageHeader,
  SearchField,
} from "./page-ui";

type StatusFilter = "all" | "pending" | "expiring" | "inactive";
type ClassFilter = "all" | ClassKey;

const statusFilters: {
  id: StatusFilter;
  label: string;
  count: number;
}[] = [
  { id: "all", label: "Semua member", count: memberSummary.total },
  { id: "pending", label: "Antrean pendaftaran", count: memberSummary.pending },
  { id: "expiring", label: "Akan berakhir", count: memberSummary.expiring },
  { id: "inactive", label: "Tidak aktif", count: memberSummary.inactive },
];

const classFilters: { id: ClassFilter; label: string }[] = [
  { id: "all", label: "Semua kelas" },
  { id: "boxing", label: "Boxing" },
  { id: "muay-thai", label: "Muay Thai" },
];

const statusTone: Record<MemberStatus, BadgeTone> = {
  Aktif: "active",
  "Akan berakhir": "ending",
  "Tidak aktif": "inactive",
};

function memberMatchesStatus(member: MemberRecord, filter: StatusFilter) {
  if (filter === "expiring") return member.status === "Akan berakhir";
  if (filter === "inactive") return member.status === "Tidak aktif";
  if (filter === "pending") return false;
  return true;
}

export function FccMemberPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [classFilter, setClassFilter] = useState<ClassFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(memberRecords[0].id);
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return memberRecords.filter(
      (member) =>
        memberMatchesStatus(member, statusFilter) &&
        (classFilter === "all" || member.classKey === classFilter) &&
        (!normalized || member.name.toLowerCase().includes(normalized)),
    );
  }, [classFilter, query, statusFilter]);

  const selected =
    filtered.find((member) => member.id === selectedId) ??
    filtered[0] ??
    memberRecords.find((member) => member.id === selectedId) ??
    memberRecords[0];

  function selectMember(id: string) {
    setSelectedId(id);
    setNotice(null);
  }

  return (
    <section className="flex min-h-full flex-col gap-4 p-4 pb-8 md:p-8">
      <PageHeader
        title="Member"
        subtitle="122 aktif · 14 akan berakhir · 31 tidak aktif · 5 pendaftaran menunggu · data contoh"
        action={<ExportButton label="Unduh daftar (PDF/CSV)" />}
      />

      <div className="grid min-w-0 gap-4 xl:grid-cols-[1.65fr_0.85fr]">
        <DashboardCard className="min-w-0 rounded-[1.75rem] border-0 p-5 shadow-fcc md:p-6">
          <div className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => (
              <FilterPill
                key={filter.id}
                active={statusFilter === filter.id}
                count={filter.count}
                onClick={() => setStatusFilter(filter.id)}
              >
                {filter.label}
              </FilterPill>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchField
              value={query}
              onChange={setQuery}
              placeholder="Cari nama member"
              label="Cari nama member"
            />
            <div className="flex flex-wrap gap-2">
              {classFilters.map((filter) => (
                <FilterPill
                  key={filter.id}
                  active={classFilter === filter.id}
                  onClick={() => setClassFilter(filter.id)}
                >
                  {filter.label}
                </FilterPill>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-xs text-muted-foreground">
                    <th className="pb-3 pr-3 font-medium">Nama</th>
                    <th className="pb-3 pr-3 font-medium">Kategori</th>
                    <th className="pb-3 pr-3 font-medium">Kelas</th>
                    <th className="pb-3 pr-3 font-medium">Masa aktif</th>
                    <th className="pb-3 pr-3 font-medium">Status</th>
                    <th className="pb-3 text-right font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((member) => (
                    <tr
                      key={member.id}
                      className={cn(
                        "border-b border-border/40 last:border-0",
                        selected.id === member.id && "bg-foreground/[0.035]",
                      )}
                    >
                      <td className="py-2.5 pr-3">
                        <button
                          type="button"
                          onClick={() => selectMember(member.id)}
                          className="flex items-center gap-3 text-left"
                        >
                          <AvatarInitials
                            initials={member.initials}
                            classKey={member.classKey}
                          />
                          <span className="font-medium hover:underline">
                            {member.name}
                          </span>
                        </button>
                      </td>
                      <td className="py-2.5 pr-3 text-muted-foreground">
                        {member.category}
                      </td>
                      <td className="py-2.5 pr-3 text-muted-foreground">
                        {member.classKey === "boxing" ? "Boxing" : "Muay Thai"}
                      </td>
                      <td className="py-2.5 pr-3 text-muted-foreground">
                        {member.periodStart} – {member.periodEnd}
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={statusTone[member.status]}>
                          {member.status}
                        </Badge>
                      </td>
                      <td className="py-2.5 text-right">
                        <Button
                          type="button"
                          variant="outline"
                          className="h-8 rounded-full border-0 bg-foreground/[0.04] px-4 text-xs font-medium"
                          onClick={() => {
                            selectMember(member.id);
                            if (member.status !== "Aktif") {
                              setNotice(
                                "Perpanjangan menunggu keputusan aturan periode membership (Q2/Q3).",
                              );
                            }
                          }}
                        >
                          {member.status === "Aktif" ? "Detail" : "Perpanjang"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">
              {statusFilter === "pending"
                ? "Antrean pendaftaran ada di halaman Verifikasi."
                : "Tidak ada member yang cocok dengan filter ini."}
            </div>
          )}

          <p className="mt-4 text-xs text-muted-foreground">
            Menampilkan {filtered.length} dari {memberSummary.total} (data
            contoh)
          </p>
        </DashboardCard>

        <MemberDetail
          member={selected}
          notice={notice}
          onRenew={() =>
            setNotice(
              "Perpanjangan menunggu keputusan aturan periode membership (Q2/Q3).",
            )
          }
        />
      </div>

      <PageBottomSpace />
    </section>
  );
}

function MemberDetail({
  member,
  notice,
  onRenew,
}: {
  member: MemberRecord;
  notice: string | null;
  onRenew: () => void;
}) {
  return (
    <DashboardCard className="min-w-0 self-start rounded-[1.75rem] border-0 p-5 shadow-fcc md:p-6">
      <div className="flex items-start gap-4">
        <AvatarInitials
          initials={member.initials}
          classKey={member.classKey}
          className="size-14 text-base"
        />
        <div className="min-w-0">
          <h3 className="truncate text-xl font-medium">{member.name}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Member FCC</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone={statusTone[member.status]}>{member.status}</Badge>
        <Badge tone="neutral">{member.category}</Badge>
        <Badge tone={member.classKey === "boxing" ? "boxing" : "muaythai"}>
          {member.classKey === "boxing" ? "Boxing" : "Muay Thai"}
        </Badge>
      </div>

      <dl className="mt-5 space-y-2 text-sm">
        <DetailRow label="WhatsApp" value={member.whatsapp} />
        <DetailRow
          label="Masa aktif"
          value={`${member.periodStart} – ${member.periodEnd}`}
        />
        {member.daysLeft !== undefined ? (
          <DetailRow label="Sisa" value={`${member.daysLeft} hari`} />
        ) : null}
        <DetailRow label="Member sejak" value={member.memberSince} />
      </dl>

      <Button
        type="button"
        className="mt-5 h-12 w-full rounded-full text-sm font-medium"
        onClick={onRenew}
      >
        Perpanjang membership
      </Button>

      {notice ? (
        <div className="mt-3">
          <Notice tone="info">{notice}</Notice>
        </div>
      ) : null}

      <div className="mt-5 border-t border-border/60 pt-4">
        <p className="text-sm font-medium">Riwayat perpanjangan</p>
        <ul className="mt-3 space-y-3">
          {member.history.map((item) => (
            <li key={item.label} className="flex gap-2 text-sm">
              <History className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

    </DashboardCard>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border/40 pb-2 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
