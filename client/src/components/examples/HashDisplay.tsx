import HashDisplay from '../HashDisplay'

export default function HashDisplayExample() {
  const mockHash = "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3";
  const mockTimestamp = new Date().toLocaleString();

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-4">
      <HashDisplay 
        hash={mockHash} 
        timestamp={mockTimestamp}
      />
    </div>
  );
}