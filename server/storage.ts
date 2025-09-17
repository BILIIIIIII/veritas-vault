import { 
  type VaultFile, 
  type InsertVaultFile, 
  type ProofReceipt, 
  type InsertProofReceipt 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Vault file operations
  getVaultFile(id: string): Promise<VaultFile | undefined>;
  getVaultFileByHash(hash: string): Promise<VaultFile | undefined>;
  createVaultFile(file: InsertVaultFile): Promise<VaultFile>;
  getAllVaultFiles(): Promise<VaultFile[]>;
  
  // Proof receipt operations
  getProofReceipt(id: string): Promise<ProofReceipt | undefined>;
  getProofReceiptByHash(hash: string): Promise<ProofReceipt | undefined>;
  createProofReceipt(receipt: InsertProofReceipt): Promise<ProofReceipt>;
  getAllProofReceipts(): Promise<ProofReceipt[]>;
}

export class MemStorage implements IStorage {
  private vaultFiles: Map<string, VaultFile>;
  private proofReceipts: Map<string, ProofReceipt>;

  constructor() {
    this.vaultFiles = new Map();
    this.proofReceipts = new Map();
  }

  // Vault file operations
  async getVaultFile(id: string): Promise<VaultFile | undefined> {
    return this.vaultFiles.get(id);
  }

  async getVaultFileByHash(hash: string): Promise<VaultFile | undefined> {
    return Array.from(this.vaultFiles.values()).find(
      (file) => file.fileHash === hash
    );
  }

  async createVaultFile(insertFile: InsertVaultFile): Promise<VaultFile> {
    const id = randomUUID();
    const uploadedAt = new Date();
    const vaultFile: VaultFile = { 
      ...insertFile, 
      id,
      uploadedAt 
    };
    this.vaultFiles.set(id, vaultFile);
    return vaultFile;
  }

  async getAllVaultFiles(): Promise<VaultFile[]> {
    return Array.from(this.vaultFiles.values());
  }

  // Proof receipt operations  
  async getProofReceipt(id: string): Promise<ProofReceipt | undefined> {
    return this.proofReceipts.get(id);
  }

  async getProofReceiptByHash(hash: string): Promise<ProofReceipt | undefined> {
    return Array.from(this.proofReceipts.values()).find(
      (receipt) => receipt.fileHash === hash
    );
  }

  async createProofReceipt(insertReceipt: InsertProofReceipt): Promise<ProofReceipt> {
    const id = randomUUID();
    const timestamp = new Date();
    const proofReceipt: ProofReceipt = { 
      ...insertReceipt, 
      id,
      timestamp 
    };
    this.proofReceipts.set(id, proofReceipt);
    return proofReceipt;
  }

  async getAllProofReceipts(): Promise<ProofReceipt[]> {
    return Array.from(this.proofReceipts.values());
  }
}

export const storage = new MemStorage();
