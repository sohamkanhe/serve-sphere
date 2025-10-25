import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, DollarSign, LayoutDashboard, Mail, CheckCircle } from "lucide-react";

const ForNgos = () => {
  return (
    <div className="container mx-auto px-4 py-12 bg-gray-50">
      <Card className="max-w-4xl mx-auto shadow-lg rounded-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6">
          <CardTitle className="text-4xl font-extrabold text-center flex items-center justify-center gap-3">
            <Heart className="w-10 h-10" /> For NGOs
          </CardTitle>
          <CardDescription className="text-center text-white/90 mt-2 text-lg">
            Join our network to amplify your impact and connect with a community dedicated to change.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="w-7 h-7 text-red-600" /> Our Mission: Connecting for Good
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              ServeSphere is dedicated to empowering Non-Governmental Organizations (NGOs) by connecting them with passionate volunteers and generous donors. Our platform is designed to amplify your impact and streamline your operations, helping you reach a wider audience and gather the support you need to thrive.
            </p>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Zero-Fee Platform:</strong> We believe in maximizing your resources. ServeSphere does not charge any fees to NGOs for using our platform, nor do we take a commission from donations. 100% of every donation goes directly to your organization.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Direct Volunteer Engagement:</strong> We connect you with potential volunteers, but the relationship is yours to build. Volunteers apply through your own forms, and you manage their information directly. ServeSphere does not store any volunteer application data.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <LayoutDashboard className="w-7 h-7 text-red-600" /> Your NGO Dashboard
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We provide a powerful and intuitive dashboard for you to manage your presence on ServeSphere. This dedicated space allows you to:
            </p>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Customize Your Page:</strong> Tell your story by adding compelling images, updating your mission, and showcasing your impact.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Manage Projects:</strong> Add and update your ongoing projects, including descriptions and dedicated photo galleries for each.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Track Donations:</strong> Access a detailed history of all donations made to your organization through the platform.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Visualize Your Impact:</strong> Our dashboard includes data visualization tools to help you understand donation trends and growth over time.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="w-7 h-7 text-red-600" /> Getting Started as an NGO Partner
            </h2>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Register Your NGO:</strong> Complete our simple registration process, providing details about your organization, mission, and legal status.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Verification Process:</strong> Our team will review your application and verify your NGO's credentials to ensure transparency and trustworthiness.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                {/* Added div for alignment */}
                <div>
                  <strong>Create Your Profile:</strong> Build a comprehensive NGO profile, including your history, projects, impact stories, and financial transparency reports.
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Mail className="w-7 h-7 text-red-600" /> Support for NGOs
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              ServeSphere provides dedicated support to our NGO partners. From onboarding assistance to best practices for engaging volunteers and donors, we are here to help you succeed.
            </p>
            <p className="text-lg text-gray-700 mt-4 leading-relaxed">
              For partnership inquiries or support, please contact us at <a href="mailto:servesphere@gmail.com" className="text-blue-600 hover:underline">servesphere@gmail.com</a>.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForNgos;