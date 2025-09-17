import { type UploadResponse } from "@shared/schema";

export class ApiClient {
  
  /**
   * Upload encrypted file to the backend
   */
  static async uploadFile(
    file: File,
    encryptedData: ArrayBuffer,
    fileHash: string,
    encryptionKey: string
  ): Promise<UploadResponse> {
    const formData = new FormData();
    
    // Create a new file from encrypted data
    const encryptedFile = new File([encryptedData], file.name, {
      type: file.type
    });
    
    formData.append('file', encryptedFile);
    formData.append('fileHash', fileHash);
    formData.append('encryptionKey', encryptionKey);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Upload failed with status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Get proof receipt by ID
   */
  static async getProofReceipt(receiptId: string): Promise<any> {
    const response = await fetch(`/api/proof/${receiptId}`);
    
    if (!response.ok) {
      throw new Error(`Failed to get proof receipt: ${response.status}`);
    }
    
    return response.json();
  }

  /**
   * Verify file by hash
   */
  static async verifyFileByHash(hash: string): Promise<any> {
    const response = await fetch(`/api/verify/${hash}`);
    
    if (!response.ok) {
      throw new Error(`Verification failed: ${response.status}`);
    }
    
    return response.json();
  }

  /**
   * Health check
   */
  static async healthCheck(): Promise<any> {
    const response = await fetch('/api/health');
    
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.status}`);
    }
    
    return response.json();
  }
}