import { ExaDrive } from 'exadrive-sdk';

// ExaDrive configuration and service
export class ExaDriveService {
  private exaDrive: ExaDrive;

  constructor(appId: string, apiKey: string) {
    this.exaDrive = new ExaDrive(appId, apiKey);
  }

  async uploadEncryptedFile(
    buffer: Buffer, 
    originalFileName: string, 
    mimeType: string
  ): Promise<{ filename: string; url: string; directoryPath: string }> {
    try {
      const virtualDirectoryPath = '/veritas-vault/encrypted-files';
      
      const response = await this.exaDrive.uploadFileWithBuffer(
        buffer,
        originalFileName,
        mimeType,
        virtualDirectoryPath
      );

      return {
        filename: response.data.filename,
        url: response.data.url,
        directoryPath: virtualDirectoryPath
      };
    } catch (error) {
      console.error('ExaDrive upload failed:', error);
      throw new Error('Failed to upload file to ExaDrive');
    }
  }

  async getFileInfo(fileName: string): Promise<any> {
    try {
      const response = await this.exaDrive.getFile(fileName);
      return response.data;
    } catch (error) {
      console.error('ExaDrive file retrieval failed:', error);
      throw new Error('Failed to retrieve file info from ExaDrive');
    }
  }
}

// Initialize ExaDrive service with environment variables
export const createExaDriveService = () => {
  const appId = process.env.EXADRIVE_APP_ID;
  const apiKey = process.env.EXADRIVE_API_KEY;

  if (!appId || !apiKey) {
    throw new Error('ExaDrive credentials not configured. Please set EXADRIVE_APP_ID and EXADRIVE_API_KEY environment variables.');
  }

  return new ExaDriveService(appId, apiKey);
};