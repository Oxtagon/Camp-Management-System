export type ClassKey = "boxing" | "muay-thai";

export type DashboardMeta = {
  title: string;
  subtitle: string;
  period: string;
};

export type Kpi = {
  id: string;
  label: string;
  value: number;
  valueKind: "number" | "currency";
  change: number;
  trend: "up" | "down";
  detail: string;
  icon: "members" | "attendance" | "income" | "expense";
  tone: "green" | "blue" | "teal" | "orange";
};

export type AttendancePoint = {
  label: string;
  boxing: number;
  muayThai: number;
};

export type MemberCompositionPoint = {
  label: string;
  value: number;
  percent: number;
  tone: "boxing" | "muay-thai" | "visit";
};

export type MoneyPoint = {
  label: string;
  income: number;
  expense: number;
};

export type SessionCapacity = {
  id: string;
  label: string;
  time: string;
  filled: number;
  capacity: number;
  classKey: ClassKey;
};

export type VerificationQueue = {
  id: string;
  label: string;
  count: number;
  tone: "purple" | "blue" | "orange";
};

export type IncomeSource = {
  id: string;
  label: string;
  amount: number;
  tone: "membership-general" | "membership-student" | "visit-general" | "visit-student";
};

export type ExpiringMember = {
  id: string;
  name: string;
  initials: string;
  classKey: ClassKey;
  endDate: string;
};

export const dashboardMeta: DashboardMeta = {
  title: "Ringkasan FCC",
  subtitle:
    "Future Combat Camp · Boxing dan Muay Thai · November 2026 · data contoh",
  period: "November 2026",
};

export const kpis: Kpi[] = [
  {
    id: "active-members",
    label: "Member aktif",
    value: 122,
    valueKind: "number",
    change: 6,
    trend: "up",
    detail: "Boxing 66 · Muay Thai 56",
    icon: "members",
    tone: "green",
  },
  {
    id: "attendance",
    label: "Absensi bulan ini",
    value: 472,
    valueKind: "number",
    change: 11,
    trend: "up",
    detail: "Boxing 253 · Muay Thai 219",
    icon: "attendance",
    tone: "blue",
  },
  {
    id: "income",
    label: "Uang masuk",
    value: 48_500_000,
    valueKind: "currency",
    change: 5,
    trend: "up",
    detail: "Renew 18 · Baru 9 · Visit 14",
    icon: "income",
    tone: "teal",
  },
  {
    id: "expense",
    label: "Uang keluar",
    value: 21_200_000,
    valueKind: "currency",
    change: 4,
    trend: "down",
    detail: "Cashflow bersih Rp 27,3 jt",
    icon: "expense",
    tone: "orange",
  },
];

export const attendanceWeekly: AttendancePoint[] = [
  { label: "Minggu 1", boxing: 58, muayThai: 49 },
  { label: "Minggu 2", boxing: 64, muayThai: 55 },
  { label: "Minggu 3", boxing: 61, muayThai: 52 },
  { label: "Minggu 4", boxing: 70, muayThai: 63 },
];

export const attendanceMonthly: AttendancePoint[] = [
  { label: "Jun", boxing: 180, muayThai: 150 },
  { label: "Jul", boxing: 190, muayThai: 160 },
  { label: "Agu", boxing: 200, muayThai: 170 },
  { label: "Sep", boxing: 210, muayThai: 180 },
  { label: "Okt", boxing: 230, muayThai: 200 },
  { label: "Nov", boxing: 253, muayThai: 219 },
];

export const memberComposition: MemberCompositionPoint[] = [
  { label: "Member Boxing", value: 66, percent: 49, tone: "boxing" },
  { label: "Member Muay Thai", value: 56, percent: 41, tone: "muay-thai" },
  { label: "Visit", value: 14, percent: 10, tone: "visit" },
];

export const moneyMonthly: MoneyPoint[] = [
  { label: "Jun", income: 38_000_000, expense: 20_000_000 },
  { label: "Jul", income: 40_000_000, expense: 21_000_000 },
  { label: "Agu", income: 42_000_000, expense: 20_500_000 },
  { label: "Sep", income: 44_000_000, expense: 21_500_000 },
  { label: "Okt", income: 45_600_000, expense: 20_900_000 },
  { label: "Nov", income: 48_500_000, expense: 21_200_000 },
];

export const moneyThisMonth: MoneyPoint[] = [
  { label: "Minggu 1", income: 10_000_000, expense: 5_000_000 },
  { label: "Minggu 2", income: 12_000_000, expense: 5_200_000 },
  { label: "Minggu 3", income: 12_500_000, expense: 5_500_000 },
  { label: "Minggu 4", income: 14_000_000, expense: 5_500_000 },
];

export const sessionCapacity: SessionCapacity[] = [
  {
    id: "boxing-1",
    label: "Boxing · Sesi 1",
    time: "19.00–21.00",
    filled: 18,
    capacity: 20,
    classKey: "boxing",
  },
  {
    id: "boxing-2",
    label: "Boxing · Sesi 2",
    time: "21.00–23.00",
    filled: 20,
    capacity: 20,
    classKey: "boxing",
  },
  {
    id: "muay-thai-1",
    label: "Muay Thai · Sesi 1",
    time: "19.00–21.00",
    filled: 12,
    capacity: 20,
    classKey: "muay-thai",
  },
  {
    id: "muay-thai-2",
    label: "Muay Thai · Sesi 2",
    time: "21.00–23.00",
    filled: 17,
    capacity: 20,
    classKey: "muay-thai",
  },
];

export const verificationQueue: VerificationQueue[] = [
  { id: "registration", label: "Pendaftaran menunggu", count: 5, tone: "purple" },
  { id: "attendance-qr", label: "QR absensi menunggu", count: 3, tone: "blue" },
  { id: "visit-unpaid", label: "Visit belum lunas", count: 2, tone: "orange" },
];

export const incomeSources: IncomeSource[] = [
  {
    id: "membership-general",
    label: "Membership Umum",
    amount: 24_000_000,
    tone: "membership-general",
  },
  {
    id: "membership-student",
    label: "Membership Pelajar",
    amount: 11_500_000,
    tone: "membership-student",
  },
  {
    id: "visit-general",
    label: "Visit Umum",
    amount: 8_000_000,
    tone: "visit-general",
  },
  {
    id: "visit-student",
    label: "Visit Pelajar",
    amount: 5_000_000,
    tone: "visit-student",
  },
];

export const expiringMembers: ExpiringMember[] = [
  {
    id: "andi-pratama",
    name: "Andi Pratama",
    initials: "AP",
    classKey: "boxing",
    endDate: "5 Des",
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma",
    initials: "SR",
    classKey: "muay-thai",
    endDate: "6 Des",
  },
  {
    id: "budi-santoso",
    name: "Budi Santoso",
    initials: "BS",
    classKey: "boxing",
    endDate: "8 Des",
  },
  {
    id: "dewi-lestari",
    name: "Dewi Lestari",
    initials: "DL",
    classKey: "muay-thai",
    endDate: "10 Des",
  },
];
