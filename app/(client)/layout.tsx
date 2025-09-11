import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Client Portal | Genius Revenue Intelligence Platform",
  description: "Track your recruitment campaign progress through our 8-phase process",
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}