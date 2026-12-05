import type { ClassKey } from "./dashboard";

export type MemberStatus = "Aktif" | "Akan berakhir" | "Tidak aktif";
export type MemberCategory = "Umum" | "Pelajar";

export type MemberRecord = {
  id: string;
  name: string;
  initials: string;
  category: MemberCategory;
  classKey: ClassKey;
  periodStart: string;
  periodEnd: string;
  status: MemberStatus;
  whatsapp: string;
  memberSince: string;
  daysLeft?: number;
  history: { label: string; detail: string }[];
};

export const memberSummary = {
  total: 167,
  active: 122,
  expiring: 14,
  inactive: 31,
  pending: 5,
};

export const memberRecords: MemberRecord[] = [
  {
    id: "andi-pratama",
    name: "Andi Pratama",
    initials: "AP",
    category: "Umum",
    classKey: "boxing",
    periodStart: "5 Nov",
    periodEnd: "5 Des 2026",
    status: "Akan berakhir",
    whatsapp: "0812-3456-7801",
    memberSince: "5 Sep 2026",
    daysLeft: 2,
    history: [
      {
        label: "Perpanjang 5 Nov – 5 Des 2026",
        detail: "Dikonfirmasi admin Rani",
      },
      { label: "Mulai member", detail: "5 Sep 2026 · disetujui admin Rani" },
    ],
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma",
    initials: "SR",
    category: "Pelajar",
    classKey: "muay-thai",
    periodStart: "6 Nov",
    periodEnd: "6 Des 2026",
    status: "Akan berakhir",
    whatsapp: "0813-2211-8890",
    memberSince: "6 Sep 2026",
    daysLeft: 3,
    history: [
      {
        label: "Perpanjang 6 Nov – 6 Des 2026",
        detail: "Dikonfirmasi admin Rani",
      },
      { label: "Mulai member", detail: "6 Sep 2026 · disetujui admin Dimas" },
    ],
  },
  {
    id: "rizky-maulana",
    name: "Rizky Maulana",
    initials: "RM",
    category: "Umum",
    classKey: "boxing",
    periodStart: "20 Nov",
    periodEnd: "20 Des 2026",
    status: "Aktif",
    whatsapp: "0857-1122-3344",
    memberSince: "20 Nov 2026",
    daysLeft: 17,
    history: [
      { label: "Mulai member", detail: "20 Nov 2026 · disetujui admin Rani" },
    ],
  },
  {
    id: "nadia-putri",
    name: "Nadia Putri",
    initials: "NP",
    category: "Pelajar",
    classKey: "boxing",
    periodStart: "25 Nov",
    periodEnd: "25 Des 2026",
    status: "Aktif",
    whatsapp: "0821-9988-7766",
    memberSince: "25 Nov 2026",
    daysLeft: 22,
    history: [
      { label: "Mulai member", detail: "25 Nov 2026 · disetujui admin Rani" },
    ],
  },
  {
    id: "fajar-nugroho",
    name: "Fajar Nugroho",
    initials: "FN",
    category: "Umum",
    classKey: "muay-thai",
    periodStart: "1 Des",
    periodEnd: "31 Des 2026",
    status: "Aktif",
    whatsapp: "0812-5566-7788",
    memberSince: "1 Des 2026",
    daysLeft: 28,
    history: [
      { label: "Mulai member", detail: "1 Des 2026 · disetujui admin Dimas" },
    ],
  },
  {
    id: "maya-sari",
    name: "Maya Sari",
    initials: "MS",
    category: "Umum",
    classKey: "muay-thai",
    periodStart: "28 Okt",
    periodEnd: "28 Nov 2026",
    status: "Tidak aktif",
    whatsapp: "0813-4455-2211",
    memberSince: "28 Okt 2025",
    history: [
      {
        label: "Perpanjang 28 Okt – 28 Nov 2026",
        detail: "Dikonfirmasi admin Dimas",
      },
      { label: "Mulai member", detail: "28 Okt 2025 · disetujui admin Rani" },
    ],
  },
  {
    id: "budi-santoso",
    name: "Budi Santoso",
    initials: "BS",
    category: "Umum",
    classKey: "boxing",
    periodStart: "8 Nov",
    periodEnd: "8 Des 2026",
    status: "Akan berakhir",
    whatsapp: "0857-6655-4433",
    memberSince: "8 Sep 2026",
    daysLeft: 5,
    history: [
      {
        label: "Perpanjang 8 Nov – 8 Des 2026",
        detail: "Dikonfirmasi admin Dimas",
      },
      { label: "Mulai member", detail: "8 Sep 2026 · disetujui admin Rani" },
    ],
  },
  {
    id: "dewi-lestari",
    name: "Dewi Lestari",
    initials: "DL",
    category: "Pelajar",
    classKey: "muay-thai",
    periodStart: "10 Nov",
    periodEnd: "10 Des 2026",
    status: "Akan berakhir",
    whatsapp: "0821-3344-5566",
    memberSince: "10 Sep 2026",
    daysLeft: 7,
    history: [
      {
        label: "Perpanjang 10 Nov – 10 Des 2026",
        detail: "Dikonfirmasi admin Rani",
      },
      { label: "Mulai member", detail: "10 Sep 2026 · disetujui admin Rani" },
    ],
  },
];
