import { Wrench, Users, Shield, ArrowRight, CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 md:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="text-blue-600" size={28} />
              <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                Maintenance System
              </h1>
            </div>
            <a
              href="/account/signin"
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Sign In
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-20 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Streamline Your Maintenance Workflow
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Say goodbye to manual registers and verbal communication. Manage all
            maintenance complaints digitally with our modern, easy-to-use
            system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/account/signup"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Started
              <ArrowRight size={20} />
            </a>
            <a
              href="/account/signin"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-medium rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-colors"
            >
              Sign In
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:px-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              For Employees
            </h3>
            <p className="text-gray-600">
              Easily submit maintenance complaints with detailed information.
              Track status in real-time and view your complaint history.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Wrench className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              For Maintenance
            </h3>
            <p className="text-gray-600">
              View assigned tasks, update progress, add work remarks, and close
              completed complaints efficiently.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-purple-600" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">For Admins</h3>
            <p className="text-gray-600">
              Monitor all complaints, assign tasks to staff, view analytics, and
              manage users from a centralized dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:px-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Why Choose Our System?
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Digital & Paperless
                </h4>
                <p className="text-gray-600">
                  No more manual registers or lost paperwork
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Real-Time Updates
                </h4>
                <p className="text-gray-600">
                  Track complaint status instantly
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Easy to Use
                </h4>
                <p className="text-gray-600">
                  Simple interface that anyone can navigate
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Analytics & Reports
                </h4>
                <p className="text-gray-600">
                  Gain insights with detailed analytics
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Mobile Friendly
                </h4>
                <p className="text-gray-600">
                  Access from any device, anywhere
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Secure & Reliable
                </h4>
                <p className="text-gray-600">Your data is safe and protected</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-20 md:px-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-lg mb-8 text-blue-100">
            Join organizations already using our system to manage maintenance
            efficiently
          </p>
          <a
            href="/account/signup"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
          >
            Create Account
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <p>
            &copy; 2026 Maintenance Complaint Management System. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
