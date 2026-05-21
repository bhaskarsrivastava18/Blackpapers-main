import "reflect-metadata";
import { DataSource } from "typeorm";
import path from "path";
import { User } from "../entities/User";
import { CookieConsent } from "../entities/CookieConsent";
import { Blog } from "../entities/Blog";
import { Resource } from "../entities/Resource";
import { Lead } from "../entities/Lead";
import { Communication } from "../entities/Communication";
import { Quotation } from "../entities/Quotation";
import { Client } from "../entities/Client";
import { ExecutionTask } from "../entities/ExecutionTask";
import { ChecklistItem } from "../entities/ChecklistItem";
import { MISReport } from "../entities/MISReport";

const dbPath = path.resolve(process.cwd(), "data", "users.db");

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: dbPath,
  driver: require("sqlite3"),
  synchronize: true,
  logging: true,
  entities: [User, CookieConsent, Blog, Resource, Lead, Communication, Quotation, Client, ExecutionTask, ChecklistItem, MISReport],
});

export const getDBConnection = async () => {
  try {
    if (!AppDataSource.isInitialized) {
      console.log("Initializing SQLite DB...");
      await AppDataSource.initialize();
      console.log("SQLite DB initialized successfully");
    } else {
      console.log("Reusing existing DB connection");
    }
    return AppDataSource;
  } catch (err) {
    console.error("❌ DB INIT ERROR:", err);
    throw err;
  }
};
