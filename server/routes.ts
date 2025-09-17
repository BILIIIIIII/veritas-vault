import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { randomUUID } from "crypto";
import { storage } from "./storage";
import { createExaDriveService } from "./exadrive";
import { 
  type UploadResponse,
  type FileProcessingStatus,
  insertVaultFileSchema,
  insertProofReceiptSchema 
} from "@shared/schema";

// Configure multer for file uploads (in-memory storage)
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  let exaDriveService: any = null;

  // Initialize ExaDrive service (will throw if credentials missing)
  try {
    exaDriveService = createExaDriveService();
  } catch (error) {
    console.warn('ExaDrive service not initialized:', (error as Error).message);
  }

  // File upload endpoint
  app.post('/api/upload', upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ 
          success: false, 
          error: 'No file provided' 
        } as UploadResponse);
      }

      if (!exaDriveService) {
        return res.status(500).json({
          success: false,
          error: 'ExaDrive service not configured. Please set EXADRIVE_APP_ID and EXADRIVE_API_KEY environment variables.'
        } as UploadResponse);
      }

      const { originalname, buffer, mimetype, size } = req.file;
      const { fileHash, encryptionKey } = req.body;

      // Validate required fields
      if (!fileHash || !encryptionKey) {
        return res.status(400).json({
          success: false,
          error: 'File hash and encryption key are required'
        } as UploadResponse);
      }

      // Check if file already exists
      const existingFile = await storage.getVaultFileByHash(fileHash);
      if (existingFile) {
        return res.status(409).json({
          success: false,
          error: 'File with this hash already exists'
        } as UploadResponse);
      }

      // Upload encrypted file to ExaDrive
      const exaDriveResult = await exaDriveService.uploadEncryptedFile(
        buffer,
        originalname,
        mimetype
      );

      // Create proof receipt
      const receiptId = randomUUID();
      const publicUrl = `${req.protocol}://${req.get('host')}/api/proof/${receiptId}`;
      
      const proofReceipt = await storage.createProofReceipt({
        fileHash,
        originalFilename: originalname,
        fileSize: size,
        publicUrl
      });

      // Store vault file metadata
      const vaultFile = await storage.createVaultFile({
        originalFilename: originalname,
        fileSize: size,
        mimeType: mimetype,
        fileHash,
        encryptionKey,
        exaDriveUrl: exaDriveResult.url,
        exaDriveDirectory: exaDriveResult.directoryPath,
        proofReceiptId: proofReceipt.id
      });

      // Return dual output
      const response: UploadResponse = {
        success: true,
        data: {
          privateKey: {
            url: exaDriveResult.url,
            password: encryptionKey
          },
          publicProof: {
            hash: fileHash,
            timestamp: proofReceipt.timestamp.toISOString(),
            receiptUrl: publicUrl
          }
        }
      };

      res.json(response);
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during file upload'
      } as UploadResponse);
    }
  });

  // Public proof receipt endpoint
  app.get('/api/proof/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const proofReceipt = await storage.getProofReceipt(id);

      if (!proofReceipt) {
        return res.status(404).json({
          error: 'Proof receipt not found'
        });
      }

      res.json({
        id: proofReceipt.id,
        fileHash: proofReceipt.fileHash,
        timestamp: proofReceipt.timestamp.toISOString(),
        originalFilename: proofReceipt.originalFilename,
        fileSize: proofReceipt.fileSize,
        verified: true,
        message: 'This receipt proves the existence and integrity of a file at the specified timestamp.'
      });
    } catch (error) {
      console.error('Proof receipt error:', error);
      res.status(500).json({
        error: 'Internal server error'
      });
    }
  });

  // Get file by hash (for verification)
  app.get('/api/verify/:hash', async (req, res) => {
    try {
      const { hash } = req.params;
      const vaultFile = await storage.getVaultFileByHash(hash);

      if (!vaultFile) {
        return res.status(404).json({
          found: false,
          message: 'No file found with this hash'
        });
      }

      const proofReceipt = await storage.getProofReceipt(vaultFile.proofReceiptId);

      res.json({
        found: true,
        fileHash: vaultFile.fileHash,
        originalFilename: vaultFile.originalFilename,
        uploadedAt: vaultFile.uploadedAt.toISOString(),
        proofReceiptUrl: proofReceipt?.publicUrl,
        verified: true
      });
    } catch (error) {
      console.error('Verification error:', error);
      res.status(500).json({
        error: 'Internal server error'
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      exaDriveConfigured: !!exaDriveService
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
