import StatusBadge from '../StatusBadge'

export default function StatusBadgeExample() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="grid gap-4">
        <div>
          <h3 className="text-lg font-semibold mb-4">Status Badges</h3>
          <div className="flex flex-wrap gap-2">
            <StatusBadge status="pending" />
            <StatusBadge status="uploading" message="Encrypting..." />
            <StatusBadge status="encrypted" />
            <StatusBadge status="verified" message="Hash Verified" />
            <StatusBadge status="error" message="Upload Failed" />
          </div>
        </div>
      </div>
    </div>
  );
}