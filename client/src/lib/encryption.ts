import CryptoJS from 'crypto-js';

export interface EncryptionResult {
  encryptedData: ArrayBuffer;
  encryptionKey: string;
  fileHash: string;
}

export interface FileProcessingProgress {
  step: number;
  message: string;
  progress: number;
}

export class EncryptionService {
  
  /**
   * Calculate SHA-256 hash of a file
   */
  static async calculateFileHash(file: File): Promise<string> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
        const hash = CryptoJS.SHA256(wordArray).toString(CryptoJS.enc.Hex);
        resolve(hash);
      };
      reader.readAsArrayBuffer(file);
    });
  }

  /**
   * Generate a secure random encryption key
   */
  static generateEncryptionKey(): string {
    return CryptoJS.lib.WordArray.random(256/8).toString(CryptoJS.enc.Base64);
  }

  /**
   * Encrypt file data using AES-256
   */
  static async encryptFile(
    file: File, 
    encryptionKey: string,
    onProgress?: (progress: FileProcessingProgress) => void
  ): Promise<EncryptionResult> {
    
    onProgress?.({
      step: 0,
      message: "Calculating file hash...",
      progress: 10
    });

    // Calculate file hash first
    const fileHash = await this.calculateFileHash(file);
    
    onProgress?.({
      step: 1,
      message: "Encrypting file...",
      progress: 50
    });

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const arrayBuffer = event.target?.result as ArrayBuffer;
          const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
          
          // Encrypt using AES-256
          const encrypted = CryptoJS.AES.encrypt(wordArray, encryptionKey, {
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
          });
          
          // Convert encrypted data to ArrayBuffer
          const encryptedString = encrypted.toString();
          const encryptedBuffer = new TextEncoder().encode(encryptedString);
          
          onProgress?.({
            step: 2,
            message: "Preparing for upload...",
            progress: 90
          });

          resolve({
            encryptedData: encryptedBuffer,
            encryptionKey,
            fileHash
          });
        } catch (error) {
          reject(new Error(`Encryption failed: ${error}`));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsArrayBuffer(file);
    });
  }

  /**
   * Decrypt file data (for verification purposes)
   */
  static decryptFile(encryptedData: ArrayBuffer, encryptionKey: string): ArrayBuffer {
    try {
      const encryptedString = new TextDecoder().decode(encryptedData);
      const decrypted = CryptoJS.AES.decrypt(encryptedString, encryptionKey, {
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });
      
      // Convert back to ArrayBuffer
      const decryptedString = decrypted.toString(CryptoJS.enc.Base64);
      const binaryString = atob(decryptedString);
      const bytes = new Uint8Array(binaryString.length);
      
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      return bytes.buffer;
    } catch (error) {
      throw new Error(`Decryption failed: ${error}`);
    }
  }

  /**
   * Verify file integrity by comparing hashes
   */
  static async verifyFileIntegrity(file: File, expectedHash: string): Promise<boolean> {
    const actualHash = await this.calculateFileHash(file);
    return actualHash === expectedHash;
  }
}