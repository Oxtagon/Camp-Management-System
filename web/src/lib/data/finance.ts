import type { MoneyPoint } from "./dashboard";

export const financeSummary = {
  period: "November 2026",
  income: 48_500_000,
  expense: 21_200_000,
  net: 27_300_000,
  incomeChange: 5,
};

export const financeMonthly: MoneyPoint[] = [
  { label: "Jun", income: 38_200_000, expense: 19_400_000 },
  { label: "Jul", income: 41_500_000, expense: 20_100_000 },
  { label: "Agu", income: 39_800_000, expense: 21_800_000 },
  { label: "Sep", income: 44_000_000, expense: 20_600_000 },
  { label: "Okt", income: 46_100_000, expense: 22_000_000 },
  { label: "Nov", income: 48_500_000, expense: 21_200_000 },
];

export const expenseCategories = [
  "Sewa tempat",
  "Listrik dan air",
  "Peralatan",
  "Pelatih",
] as const;

export type ExpenseCategory = (typeof expenseCategories)[number];

export type TransactionType = "Membership" | "Visit" | "Pengeluaran";

export type TransactionRecord = {
  id: string;
  date: string;
  type: TransactionType;
  description: string;
  amount: number;
  admin: string;
};

export const transactions: TransactionRecord[] = [
  {
    id: "trx-1",
    date: "3 Des",
    type: "Membership",
    description: "Perpanjang: Andi Pratama",
    amount: 950_000,
    admin: "Rani",
  },
  {
    id: "trx-2",
    date: "3 Des",
    type: "Visit",
    description: "Visit Boxing: Doni Kurniawan",
    amount: 75_000,
    admin: "Rani",
  },
  {
    id: "trx-3",
    date: "2 Des",
    type: "Pengeluaran",
    description: "Listrik dan air: tagihan bulanan",
    amount: -1_250_000,
    admin: "Dimas",
  },
  {
    id: "trx-4",
    date: "2 Des",
    type: "Membership",
    description: "Member baru: Fajar Nugroho",
    amount: 600_000,
    admin: "Rani",
  },
  {
    id: "trx-5",
    date: "1 Des",
    type: "Pengeluaran",
    description: "Peralatan: sarung tinju",
    amount: -900_000,
    admin: "Dimas",
  },
  {
    id: "trx-6",
    date: "30 Nov",
    type: "Visit",
    description: "Visit Muay Thai: Salsa Amelia",
    amount: 60_000,
    admin: "Dimas",
  },
];
