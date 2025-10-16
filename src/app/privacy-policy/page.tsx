import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Mail, Calendar, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy - Givify Technologies",
  description: "Privacy Policy for Givify Technologies. Learn how we collect, use, and protect your personal information in compliance with GDPR and Ghana Data Protection Act.",
  robots: "index, follow",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-givify-purple to-givify-orange rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <div className="flex items-center justify-center space-x-4 mt-6 text-sm text-gray-500">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Last updated: January 2025
            </div>
            <div className="flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              GDPR & Ghana Data Protection Act Compliant
            </div>
          </div>
        </div>

        {/* Privacy Policy Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">1. Introduction</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Givify Technologies (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy and personal information. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit 
                  our website or use our services.
                </p>
                <p>
                  This policy complies with the General Data Protection Regulation (GDPR) and the Ghana Data Protection Act, 
                  ensuring that your personal data is handled with the highest standards of care and security.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Information We Collect */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">2. Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Personal Information:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Company information and job title</li>
                    <li>Communication preferences</li>
                    <li>Project requirements and specifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Technical Information:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>IP address and browser information</li>
                    <li>Website usage data and analytics</li>
                    <li>Device information and operating system</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* How We Use Information */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">3. How We Use Your Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>We use your information for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Providing and improving our services</li>
                  <li>Communicating with you about projects and inquiries</li>
                  <li>Processing payments and managing accounts</li>
                  <li>Analyzing website usage to enhance user experience</li>
                  <li>Complying with legal obligations</li>
                  <li>Marketing and promotional communications (with your consent)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Data Sharing */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">4. Information Sharing and Disclosure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>With your explicit consent</li>
                  <li>To comply with legal requirements or court orders</li>
                  <li>To protect our rights, property, or safety</li>
                  <li>With trusted service providers who assist in our operations</li>
                  <li>In connection with a business transfer or acquisition</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Data Security */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">5. Data Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Encryption of sensitive data</li>
                  <li>Secure data transmission protocols</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication systems</li>
                  <li>Employee training on data protection</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Your Rights */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">6. Your Rights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>Under GDPR and Ghana Data Protection Act, you have the following rights:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Right to Access:</strong> Request copies of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Correct inaccurate or incomplete data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your personal data</li>
                  <li><strong>Right to Restrict Processing:</strong> Limit how we use your data</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Right to Object:</strong> Object to processing of your personal data</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Cookies */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">7. Cookies and Tracking Technologies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, 
                  and personalize content. You can control cookie settings through your browser preferences.
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Types of cookies we use:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Essential cookies for website functionality</li>
                    <li>Analytics cookies to understand user behavior</li>
                    <li>Marketing cookies for personalized content</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div>
            <Card className="border-0 shadow-lg bg-gradient-to-r from-givify-purple/10 to-givify-orange/10">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">8. Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  If you have any questions about this Privacy Policy or wish to exercise your rights, 
                  please contact us:
                </p>
                <div className="bg-white rounded-lg p-6 mt-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <Mail className="h-6 w-6 text-givify-purple" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Privacy Officer</h4>
                      <p className="text-givify-purple font-medium">privacy@givifytechnologies.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-6 w-6 text-givify-purple" />
                    <div>
                      <h4 className="font-semibold text-gray-900">General Inquiries</h4>
                      <p className="text-givify-purple font-medium">support@givifytechnologies.com</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  We will respond to your inquiry within 30 days as required by applicable data protection laws.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Changes to Policy */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">9. Changes to This Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. 
                  We will notify you of any material changes by posting the updated policy on our website and updating the 
                  &ldquo;Last updated&rdquo; date.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
