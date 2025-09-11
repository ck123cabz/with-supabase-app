"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { 
  AlertTriangle, 
  MessageSquare, 
  Mail,
  Search
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ClientIndexPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to fallback page after a brief moment
    const timeout = setTimeout(() => {
      router.push("/client/fallback");
    }, 100);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Search className="h-8 w-8 text-amber-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Required</h2>
        <p className="text-gray-600 mb-6">
          You need a valid campaign link to access the client portal.
        </p>
        <Button onClick={() => router.push("/client/fallback")}>
          Get Help Accessing Your Campaign
        </Button>
      </div>
    </div>
  );
}