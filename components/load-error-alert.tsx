import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function LoadErrorAlert({
  message = "Could not load shows. Please try again later.",
}: {
  message?: string;
}) {
  return (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
