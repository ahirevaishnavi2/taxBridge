import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // user, admin, country_authority
  
  // Personal details
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  
  // Tax identity details
  homeCountry: text("home_country").notNull(),
  panNumber: text("pan_number"),
  aadhaarNumber: text("aadhaar_number"),
  foreignCountry: text("foreign_country"),
  tinNumber: text("tin_number"),
  workPermitNumber: text("work_permit_number"),
  
  // Generated DID and MTI
  did: text("did"),
  mti: text("mti"), // Migrant Tax Identity
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const receipts = pgTable("receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Receipt details
  title: text("title").notNull(),
  description: text("description"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").notNull(),
  taxType: text("tax_type").notNull(), // income_tax, vat, social_security, etc.
  
  // Country and authority info
  issuingCountry: text("issuing_country").notNull(),
  issuingAuthority: text("issuing_authority").notNull(),
  
  // Blockchain and verification
  ipfsHash: text("ipfs_hash"),
  blockchainTxId: text("blockchain_tx_id"),
  zkpProof: text("zkp_proof"),
  verificationStatus: text("verification_status").notNull().default("pending"), // pending, verified, rejected
  
  // Timestamps
  receiptDate: timestamp("receipt_date").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
  verifiedAt: timestamp("verified_at"),
});

export const blockchainTransactions = pgTable("blockchain_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  blockNumber: text("block_number").notNull(),
  transactionHash: text("transaction_hash").notNull().unique(),
  
  // Transaction details
  transactionType: text("transaction_type").notNull(), // zkp_verification, credit_settlement, dtaa_update
  fromCountry: text("from_country").notNull(),
  toCountry: text("to_country").notNull(),
  
  // Related data
  userId: varchar("user_id").references(() => users.id),
  receiptId: varchar("receipt_id").references(() => receipts.id),
  
  // Transaction metadata
  amount: decimal("amount", { precision: 10, scale: 2 }),
  currency: text("currency"),
  metadata: jsonb("metadata"),
  
  // Status and timing
  status: text("status").notNull().default("confirmed"), // pending, confirmed, failed
  timestamp: timestamp("timestamp").defaultNow(),
});

export const countryNodes = pgTable("country_nodes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  countryCode: text("country_code").notNull().unique(),
  countryName: text("country_name").notNull(),
  
  // Node details
  nodeAddress: text("node_address").notNull(),
  publicKey: text("public_key").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  
  // Authority info
  authorityName: text("authority_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  
  // Network stats
  uptime: decimal("uptime", { precision: 5, scale: 2 }).default("99.9"),
  lastSyncTime: timestamp("last_sync_time").defaultNow(),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertReceiptSchema = createInsertSchema(receipts).omit({
  id: true,
  uploadedAt: true,
  verifiedAt: true,
});

export const insertBlockchainTransactionSchema = createInsertSchema(blockchainTransactions).omit({
  id: true,
  timestamp: true,
});

export const insertCountryNodeSchema = createInsertSchema(countryNodes).omit({
  id: true,
  createdAt: true,
  lastSyncTime: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Receipt = typeof receipts.$inferSelect;
export type InsertReceipt = z.infer<typeof insertReceiptSchema>;

export type BlockchainTransaction = typeof blockchainTransactions.$inferSelect;
export type InsertBlockchainTransaction = z.infer<typeof insertBlockchainTransactionSchema>;

export type CountryNode = typeof countryNodes.$inferSelect;
export type InsertCountryNode = z.infer<typeof insertCountryNodeSchema>;

// Login schema
export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginData = z.infer<typeof loginSchema>;

// Onboarding schema
export const onboardingSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  homeCountry: z.string().min(1, "Home country is required"),
  panNumber: z.string().optional(),
  aadhaarNumber: z.string().optional(),
  foreignCountry: z.string().min(1, "Foreign country is required"),
  tinNumber: z.string().min(1, "TIN number is required"),
  workPermitNumber: z.string().optional(),
});

export type OnboardingData = z.infer<typeof onboardingSchema>;
