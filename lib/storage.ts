import { promises as fs } from "fs";
import path from "path";
import type { ContactRequest } from "./types";

const REDIS_KEY = "contact-requests";
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "requests.json");

function useRedis(): boolean {
  return Boolean(
    (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) ||
      (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  );
}

function getRedisUrl(): string {
  return process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
}

function getRedisToken(): string {
  return process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
}

async function readFromFile(): Promise<ContactRequest[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as ContactRequest[];
  } catch {
    return [];
  }
}

async function writeToFile(requests: ContactRequest[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(requests, null, 2), "utf-8");
}

async function getRedisClient() {
  const { Redis } = await import("@upstash/redis");
  return new Redis({
    url: getRedisUrl(),
    token: getRedisToken(),
  });
}

async function readFromRedis(): Promise<ContactRequest[]> {
  const redis = await getRedisClient();
  const data = await redis.get<ContactRequest[]>(REDIS_KEY);
  return data ?? [];
}

async function writeToRedis(requests: ContactRequest[]): Promise<void> {
  const redis = await getRedisClient();
  await redis.set(REDIS_KEY, requests);
}

export async function readAllRequests(): Promise<ContactRequest[]> {
  if (useRedis()) return readFromRedis();
  return readFromFile();
}

export async function writeAllRequests(requests: ContactRequest[]): Promise<void> {
  if (useRedis()) return writeToRedis(requests);
  return writeToFile(requests);
}

export function getStorageMode(): "redis" | "file" {
  return useRedis() ? "redis" : "file";
}
