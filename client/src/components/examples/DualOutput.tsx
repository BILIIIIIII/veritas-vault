import DualOutput from '../DualOutput'

export default function DualOutputExample() {
  const mockPrivateKey = {
    url: "https://exadrivecdn.com/vault/encrypted/abc123def456",
    password: "K7mN9pQ2rT8wX3vY6zB1cE4"
  };

  const mockPublicProof = {
    hash: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
    timestamp: new Date().toISOString(),
    receiptUrl: "https://veritas-vault.com/proof/abc123"
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <DualOutput 
        privateKey={mockPrivateKey} 
        publicProof={mockPublicProof} 
      />
    </div>
  );
}