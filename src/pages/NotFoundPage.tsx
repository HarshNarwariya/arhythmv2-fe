import { Button, Card } from "@heroui/react";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 items-center justify-center py-16">
      <Card className="max-w-md w-full p-8 text-center">
        <Card.Header className="flex flex-col gap-2">
          <p className="text-muted text-sm font-medium uppercase tracking-wide">Error 404</p>
          <Card.Title className="text-3xl">Page not found</Card.Title>
          <Card.Description>
            This URL does not exist in ARhythm. Check the address or go back home.
          </Card.Description>
        </Card.Header>
        <Card.Footer className="justify-center pt-4">
          <Button variant="primary" onPress={() => navigate("/")}>
            Back to home
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}