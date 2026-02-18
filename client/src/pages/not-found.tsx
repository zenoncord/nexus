import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md bg-zinc-950 border-zinc-800">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-red-500">
            <AlertCircle className="h-8 w-8" />
            <h1 className="text-2xl font-bold font-display">404 Error</h1>
          </div>

          <p className="mt-4 text-sm text-zinc-400 mb-6">
            The page you are looking for does not exist. It might have been moved or deleted.
          </p>

          <Link href="/">
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium">
              Return to Dashboard
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
