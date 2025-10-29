import { Button } from '@meccs-ui/core';
import { toast } from 'sonner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Alert,
  AlertDescription,
  AlertTitle,
  Progress
} from '@meccs-ui/core';

const FeedbackTest = () => {
  const showToast = () => {
    toast('Toast Notification', {
      description: 'This is a toast notification from the library.',
    });
  };

  const showSonnerToast = () => {
    toast.success('Sonner toast', {
      description: 'This is a Sonner toast notification.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Feedback Test</h1>
        <p className="text-muted-foreground">
          Test feedback components like toasts, alerts, and progress indicators
        </p>
      </div>

      {/* Toast */}
      <Card>
        <CardHeader>
          <CardTitle>Toast Notifications</CardTitle>
          <CardDescription>Show temporary feedback messages</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Button onClick={showToast}>Show Toast</Button>
          <Button onClick={showSonnerToast} variant="outline">
            Show Sonner Toast
          </Button>
        </CardContent>
      </Card>

      {/* Alert */}
      <Card>
        <CardHeader>
          <CardTitle>Alerts</CardTitle>
          <CardDescription>Different alert styles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>This is a default alert message.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>This is a destructive alert for errors.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Progress Indicators</CardTitle>
          <CardDescription>Loading and progress states</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm">Progress: 30%</p>
            <Progress value={30} />
          </div>
          <div className="space-y-2">
            <p className="text-sm">Progress: 60%</p>
            <Progress value={60} />
          </div>
          <div className="space-y-2">
            <p className="text-sm">Progress: 90%</p>
            <Progress value={90} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FeedbackTest;

