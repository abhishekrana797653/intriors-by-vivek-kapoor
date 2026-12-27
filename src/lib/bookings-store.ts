import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type BookingStatus = "New" | "Contacted" | "Booked" | "Closed";
export type EmailDeliveryState = "sent_smtp" | "sent_formsubmit" | "pending";

export interface BookingRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  bhk: string;
  scope: string;
  stylePref: string;
  city: string;
  projectType: string;
  source: string;
  notes: string;
  status: BookingStatus;
  emailStatus: EmailDeliveryState;
}

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(BOOKINGS_FILE);
  } catch {
    await fs.writeFile(BOOKINGS_FILE, "[]", "utf-8");
  }
}

async function readAll(): Promise<BookingRecord[]> {
  await ensureStore();
  try {
    const raw = await fs.readFile(BOOKINGS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookingRecord[]) : [];
  } catch (err) {
    console.error("[bookings-store] Failed to read bookings:", err);
    return [];
  }
}

async function writeAll(records: BookingRecord[]): Promise<void> {
  await ensureStore();
  const tempFile = `${BOOKINGS_FILE}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(records, null, 2), "utf-8");
  await fs.rename(tempFile, BOOKINGS_FILE);
}

export async function listBookings(): Promise<BookingRecord[]> {
  const all = await readAll();
  return all.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function saveBooking(
  input: Omit<BookingRecord, "id" | "createdAt" | "status">
): Promise<BookingRecord> {
  const all = await readAll();
  const record: BookingRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "New",
    ...input,
  };
  all.unshift(record);
  await writeAll(all);
  return record;
}

export async function updateBookingEmailStatus(
  id: string,
  emailStatus: EmailDeliveryState
): Promise<void> {
  const all = await readAll();
  const idx = all.findIndex((item) => item.id === id);
  if (idx === -1) return;
  all[idx] = { ...all[idx], emailStatus };
  await writeAll(all);
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<BookingRecord | null> {
  const all = await readAll();
  const idx = all.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], status };
  await writeAll(all);
  return all[idx];
}

export async function deleteBooking(id: string): Promise<boolean> {
  const all = await readAll();
  const next = all.filter((item) => item.id !== id);
  if (next.length === all.length) return false;
  await writeAll(next);
  return true;
}
