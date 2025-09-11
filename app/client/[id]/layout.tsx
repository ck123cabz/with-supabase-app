import { notFound } from "next/navigation";
import { isValidClientId, getClientCampaign } from "@/lib/mockData";
import type { Metadata } from "next";

interface ClientLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  
  if (!isValidClientId(id)) {
    return {
      title: "Client Portal - Access Required",
      description: "Valid client access required"
    };
  }

  const campaign = getClientCampaign(id);
  
  return {
    title: `${campaign?.clientName} - Genius Revenue Intelligence Portal`,
    description: `Client portal for ${campaign?.position} recruitment campaign at ${campaign?.company}`,
  };
}

export default async function ClientLayout({ children, params }: ClientLayoutProps) {
  const { id } = await params;
  
  // Validate client ID exists in our mock data
  if (!isValidClientId(id)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}