import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Veritas Vault schema for secure file storage
export const vaultFiles = pgTable("vault_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalFilename: text("original_filename").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  fileHash: text("file_hash").notNull(), // SHA-256 hash
  encryptionKey: text("encryption_key").notNull(), // AES encryption key
  exaDriveUrl: text("exadrive_url").notNull(), // ExaDrive CDN URL
  exaDriveDirectory: text("exadrive_directory").notNull(),
  proofReceiptId: text("proof_receipt_id").notNull(),
  uploadedAt: timestamp("uploaded_at").notNull().default(sql`now()`),
});

export const proofReceipts = pgTable("proof_receipts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileHash: text("file_hash").notNull(),
  timestamp: timestamp("timestamp").notNull().default(sql`now()`),
  originalFilename: text("original_filename").notNull(),
  fileSize: integer("file_size").notNull(),
  publicUrl: text("public_url").notNull(), // Public proof receipt URL
});

// Insert schemas for validation
export const insertVaultFileSchema = createInsertSchema(vaultFiles).omit({
  id: true,
  uploadedAt: true,
});

export const insertProofReceiptSchema = createInsertSchema(proofReceipts).omit({
  id: true,
  timestamp: true,
});

// Types
export type VaultFile = typeof vaultFiles.$inferSelect;
export type InsertVaultFile = z.infer<typeof insertVaultFileSchema>;
export type ProofReceipt = typeof proofReceipts.$inferSelect;
export type InsertProofReceipt = z.infer<typeof insertProofReceiptSchema>;

// API response types
export interface UploadResponse {
  success: boolean;
  data?: {
    privateKey: {
      url: string;
      password: string;
    };
    publicProof: {
      hash: string;
      timestamp: string;
      receiptUrl: string;
    };
  };
  error?: string;
}

export interface FileProcessingStatus {
  step: number;
  message: string;
  progress: number;
}
