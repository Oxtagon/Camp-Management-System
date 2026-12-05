import type { MemberCategory } from "./member";
import type { ClassKey } from "./dashboard";

export type VerificationKind = "registration" | "attendance" | "visit";

export type VerificationItem = {
  id: string;
  kind: VerificationKind;
  code: string;
  name: string;
  initials: string;
  status: "Pending";
  dateLabel: string;
  timeLabel: string;
  shortDate: string;
  category: MemberCategory;
  classKey?: ClassKey;
  session?: string;
  whatsapp: string;
  proofLabel?: string;
};

export const verificationTabs = [
  { id: "registration", label: "Pendaftaran" },
  { id: "attendance", label: "Absensi" },
  { id: "visit", label: "Visit" },
] as const;

export const verificationItems: VerificationItem[] = [
  {
    id: "reg-kevin",
    kind: "registration",
    code: "REG-4F8K2A",
    name: "Kevin Hartono",
    initials: "KH",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "10.12",
    shortDate: "3 Des, 10.12",
    category: "Umum",
    whatsapp: "0812-8800-1234",
    proofLabel: "Tidak perlu",
  },
  {
    id: "reg-alya",
    kind: "registration",
    code: "REG-2H7P4B",
    name: "Alya Safitri",
    initials: "AS",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "09.40",
    shortDate: "3 Des, 09.40",
    category: "Pelajar",
    whatsapp: "0813-2211-4455",
    proofLabel: "Cukup verifikasi admin",
  },
  {
    id: "reg-rangga",
    kind: "registration",
    code: "REG-9Q3L6C",
    name: "Rangga Wijaya",
    initials: "RW",
    status: "Pending",
    dateLabel: "2 Des 2026",
    timeLabel: "20.15",
    shortDate: "2 Des, 20.15",
    category: "Umum",
    whatsapp: "0857-7788-1122",
    proofLabel: "Tidak perlu",
  },
  {
    id: "att-andi",
    kind: "attendance",
    code: "ABS-7K2M9Q",
    name: "Andi Pratama",
    initials: "AP",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "19.04",
    shortDate: "3 Des, 19.04",
    category: "Umum",
    classKey: "boxing",
    session: "Sesi 1 · 19.00–21.00",
    whatsapp: "0812-3456-7801",
  },
  {
    id: "att-nadia",
    kind: "attendance",
    code: "ABS-3M8T5R",
    name: "Nadia Putri",
    initials: "NP",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "19.12",
    shortDate: "3 Des, 19.12",
    category: "Pelajar",
    classKey: "boxing",
    session: "Sesi 1 · 19.00–21.00",
    whatsapp: "0821-9988-7766",
  },
  {
    id: "att-siti",
    kind: "attendance",
    code: "ABS-6B2N8K",
    name: "Siti Rahma",
    initials: "SR",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "19.05",
    shortDate: "3 Des, 19.05",
    category: "Pelajar",
    classKey: "muay-thai",
    session: "Sesi 1 · 19.00–21.00",
    whatsapp: "0813-2211-8890",
  },
  {
    id: "visit-doni",
    kind: "visit",
    code: "VIS-8Y4Z2L",
    name: "Doni Kurniawan",
    initials: "DK",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "19.20",
    shortDate: "3 Des, 19.20",
    category: "Umum",
    whatsapp: "0857-1234-9090",
  },
  {
    id: "visit-salsa",
    kind: "visit",
    code: "VIS-5C1N7D",
    name: "Salsa Amelia",
    initials: "SA",
    status: "Pending",
    dateLabel: "3 Des 2026",
    timeLabel: "18.50",
    shortDate: "3 Des, 18.50",
    category: "Pelajar",
    whatsapp: "0821-5566-3344",
  },
];
