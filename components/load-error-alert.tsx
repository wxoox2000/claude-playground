import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function LoadErrorAlert() {
  return (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Could not load shows. Please try again later.
      </AlertDescription>
    </Alert>
  );
}
