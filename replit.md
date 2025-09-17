# Veritas Vault - Secure Document Storage for Journalists

## Overview

Veritas Vault is a secure, decentralized application designed specifically for journalists who need verifiable, tamper-proof file storage. The application implements a unique "Dual-Output System" that provides both secure encrypted storage and public proof of document integrity.

**Core Features:**

- Client-side AES-256 encryption before upload
- SHA-256 hash generation for document integrity verification
- Decentralized storage via ExaDrive network
- Dual outputs: Private Key (encrypted file access) and Public Proof Receipt (integrity verification)
- Professional security-focused UI design inspired by tools like 1Password and Bitwarden

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript and Vite for development
- **UI Library**: Radix UI components with custom Tailwind CSS styling
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Custom component library following security-focused design guidelines with dark mode as default

### Backend Architecture  

- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with file upload support via multer
- **Storage Strategy**: In-memory storage (MemStorage) as default with interface for future database integration
- **File Processing**: Server-side handling of encrypted file uploads and metadata storage

### Security & Encryption

- **Client-Side Encryption**: AES-256 encryption using CryptoJS library before any data leaves the browser
- **Hash Generation**: SHA-256 cryptographic hashing for file integrity verification
- **Key Management**: Secure random key generation with Base64 encoding
- **Zero-Trust Model**: Server never has access to unencrypted file contents

### Data Storage Solutions

- **Primary Storage**: ExaDrive decentralized network for encrypted files
- **Metadata Storage**: Configurable storage layer (in-memory by default, Drizzle ORM ready for PostgreSQL)
- **Database Schema**: Two main entities - VaultFiles and ProofReceipts with proper relationships and indexing

### File Upload & Processing Pipeline

1. **Client-side hash calculation** of original file using SHA-256
2. **Client-side AES-256 encryption** with generated random key  
3. **Upload to ExaDrive** via SDK integration
4. **Metadata storage** linking encrypted file URL with hash and keys
5. **Dual output generation** providing private access and public proof

## External Dependencies

### Core Infrastructure

- **ExaDrive SDK**: Decentralized storage network for encrypted file hosting
- **Neon Database**: PostgreSQL-compatible serverless database (configured but not required)
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support

### Encryption & Security

- **CryptoJS**: Client-side cryptographic operations (AES-256, SHA-256)
- **Node.js Crypto**: Server-side cryptographic utilities for secure random generation

### UI & Styling

- **Radix UI**: Accessible, unstyled component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter (primary) and JetBrains Mono (code/hashes) typography

### Development & Build

- **Vite**: Fast build tool with HMR and TypeScript support
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form validation and management
- **Zod**: Runtime type validation and schema definition

### File Handling

- **Multer**: Multipart/form-data handling for file uploads
- **Connect-PG-Simple**: PostgreSQL session store (when database is enabled)
