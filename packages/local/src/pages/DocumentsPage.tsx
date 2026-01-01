export const AllDocumentsPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">All Documents</h1>
      <p className="text-base text-muted-foreground mb-6">View all your documents.</p>
      <div className="p-4 border border-border rounded-lg">
        <p className="text-sm text-muted-foreground">All documents content goes here</p>
      </div>
    </div>
  );
};

export const RecentDocumentsPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">Recent Documents</h1>
      <p className="text-base text-muted-foreground mb-6">View your recently accessed documents.</p>
      <div className="p-4 border border-border rounded-lg">
        <p className="text-sm text-muted-foreground">Recent documents content goes here</p>
      </div>
    </div>
  );
};

export const SharedDocumentsPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">Shared with Me</h1>
      <p className="text-base text-muted-foreground mb-6">View documents shared with you.</p>
      <div className="p-4 border border-border rounded-lg">
        <p className="text-sm text-muted-foreground">Shared documents content goes here</p>
      </div>
    </div>
  );
};

