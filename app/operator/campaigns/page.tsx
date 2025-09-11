"use client"

import { redirect } from 'next/navigation'

// This page shows all campaigns - redirects to the main operator dashboard
export default function CampaignsPage() {
  redirect('/')
}