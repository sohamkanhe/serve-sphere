import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, FormInput, Mail, Phone, CheckCircle } from "lucide-react";

const VolunteerGuide = () => {
  return (
    <div className="container mx-auto px-4 py-12 bg-gray-50">
      <Card className="max-w-4xl mx-auto shadow-lg rounded-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6">
          <CardTitle className="text-4xl font-extrabold text-center flex items-center justify-center gap-3">
            <Users className="w-10 h-10" /> Volunteer Guide
          </CardTitle>
          <CardDescription className="text-center text-white/90 mt-2 text-lg">
            Your dedication can transform lives. Here's how to get started on your volunteering journey.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FormInput className="w-7 h-7 text-blue-600" /> Getting Started as a Volunteer
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Welcome to the ServeSphere Volunteer Guide! We are thrilled that you are considering dedicating your time and skills to make a difference. Volunteers are the backbone of our mission, and your efforts directly contribute to the success of the NGOs.
            </p>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Browse Opportunities:</strong> Explore our platform to find a wide range of volunteer opportunities posted by verified NGOs. You can filter by cause, location, skills required, and time commitment.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Apply Directly to NGOs:</strong> When you find an opportunity that resonates with you, click the <strong>"Volunteer" button</strong> on the NGO's profile page. This will open a link to an external application form provided directly by the NGO.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Important Note on Data:</strong> ServeSphere acts as a connector. We do not store your volunteering application details. All information you provide in the NGO's external form is directly submitted to and managed by that specific NGO.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>NGO Contact:</strong> After you submit your form, the NGO will review your application and contact you directly. They will use the email address or mobile number you provided within their application form to get in touch.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Prepare for Your Role:</strong> Before starting, ensure you understand the project's goals, your responsibilities, and any specific training or requirements.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="w-7 h-7 text-blue-600" /> Volunteer Best Practices
            </h2>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Commitment:</strong> Honor your commitments. If unforeseen circumstances arise, communicate promptly with the NGO.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Respect:</strong> Treat all individuals with respect and cultural sensitivity.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Confidentiality:</strong> Respect the privacy and confidentiality of beneficiaries and the NGO's internal information.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Feedback:</strong> Provide constructive feedback to the NGO and to ServeSphere to help us improve.
                </div>
              </li>
            </ul>
          </section>
        </CardContent>

        {/* This contact paragraph is in a separate CardContent block for clean spacing. */}
        <CardContent className="p-8 pt-0">
          <p className="text-lg text-gray-700">
            If you have any questions or need assistance, please contact our volunteer support team at <a href="mailto:servesphere@gmail.com" className="text-blue-600 hover:underline">servesphere@gmail.com</a>.
          </p>
        </CardContent>

      </Card>
    </div>
  );
};

export default VolunteerGuide;