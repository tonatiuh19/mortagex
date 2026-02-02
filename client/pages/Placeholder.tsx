import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/layout/AppLayout";

interface PlaceholderProps {
  title: string;
  description: string;
  backLink?: string;
  icon?: React.ReactNode;
}

export default function Placeholder({
  title,
  description,
  backLink = "/",
  icon,
}: PlaceholderProps) {
  return (
    <AppLayout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          {icon && <div className="mb-6 flex justify-center">{icon}</div>}

          <h1 className="text-3xl font-bold text-foreground mb-3">{title}</h1>

          <p className="text-muted-foreground mb-8">{description}</p>

          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              This page is coming soon. Let us know what you'd like to see here!
            </p>

            <Link to={backLink}>
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
