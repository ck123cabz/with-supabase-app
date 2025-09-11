"use client";

import * as React from "react";
import { 
  AlertTriangle, 
  MessageSquare, 
  Phone, 
  Mail, 
  RefreshCw,
  ArrowLeft,
  Search,
  HelpCircle
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ClientFallbackPage() {
  const [email, setEmail] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleRequestNewLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    alert("Request submitted! We'll send you a new link within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Genius Revenue Intelligence</h1>
                <p className="text-sm text-gray-500">AI-powered recruitment platform</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="h-10 w-10 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Access Required</h2>
          <p className="text-xl text-gray-600 mb-2">
            The campaign link you're trying to access is invalid or has expired.
          </p>
          <p className="text-gray-500">
            Don't worry - we can help you get back to your recruitment campaign portal.
          </p>
        </div>

        {/* Alert */}
        <Alert className="mb-8 border-amber-200 bg-amber-50">
          <HelpCircle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-amber-800">
            <strong>Common reasons for this error:</strong> The link may have expired, been mistyped, 
            or your campaign may have been completed. Check your email for the most recent link.
          </AlertDescription>
        </Alert>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Request New Link */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-blue-600" />
                Request New Access Link
              </CardTitle>
              <CardDescription>
                Get a fresh link to your campaign portal sent to your email
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRequestNewLink} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Use the email address associated with your campaign
                  </p>
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 mr-2" />
                      Send New Link
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-green-600" />
                Contact Support
              </CardTitle>
              <CardDescription>
                Speak with our team for immediate assistance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-gray-600 mb-4">
                Our support team is available to help you access your campaign 
                and answer any questions about your recruitment process.
              </div>
              
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Live Chat Support
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="h-4 w-4 mr-2" />
                  Call (555) 123-4567
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="h-4 w-4 mr-2" />
                  Email support@geniusrevenue.ai
                </Button>
              </div>

              <div className="text-xs text-gray-500 pt-2 border-t">
                <strong>Business Hours:</strong> Monday - Friday, 9AM - 6PM EST<br />
                <strong>Emergency:</strong> 24/7 support for urgent campaign issues
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Help */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-purple-600" />
              Looking for Something Else?
            </CardTitle>
            <CardDescription>
              Common actions and quick links
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Campaign Status</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Check the current status of your recruitment campaign
                </p>
                <Button variant="outline" size="sm">View Status</Button>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Recent Updates</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Get the latest updates on your candidate pipeline
                </p>
                <Button variant="outline" size="sm">View Updates</Button>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Schedule Call</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Book a call with your dedicated recruiter
                </p>
                <Button variant="outline" size="sm">Book Now</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Note */}
        <div className="text-center mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-medium text-blue-900 mb-2">Security & Privacy</h3>
          <p className="text-sm text-blue-700">
            Your campaign links are unique and secure. For your protection, links may expire 
            after a period of inactivity. We never share your campaign information with unauthorized parties.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Genius Revenue Intelligence</p>
                <p className="text-xs text-gray-500">AI-powered recruitment platform</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              © 2024 Genius Revenue. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}