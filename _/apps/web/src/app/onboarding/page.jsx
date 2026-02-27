import { useState, useEffect } from "react";
import { Wrench, Users, Shield } from "lucide-react";
import { toast, Toaster } from "sonner";

export default function OnboardingPage() {
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!role) {
      toast.error("Please select a role");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, department }),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      toast.success("Profile updated successfully!");

      // Redirect based on role
      setTimeout(() => {
        if (role === "admin") {
          window.location.href = "/admin";
        } else if (role === "maintenance") {
          window.location.href = "/maintenance";
        } else {
          window.location.href = "/employee";
        }
      }, 500);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome to Your Workspace
          </h1>
          <p className="text-gray-600">
            Please select your role to get started
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Select Your Role
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setRole("admin")}
              className={`p-4 rounded-lg border-2 transition-all ${
                role === "admin"
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              <Wrench className="w-8 h-8 mb-2 mx-auto" />
              <div className="text-center">
                <div className="font-semibold">Administrator</div>
                <div className="text-sm text-gray-500">
                  Full access to all features
                </div>
              </div>
            </button>

            <button
              onClick={() => setRole("maintenance")}
              className={`p-4 rounded-lg border-2 transition-all ${
                role === "maintenance"
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              <Shield className="w-8 h-8 mb-2 mx-auto" />
              <div className="text-center">
                <div className="font-semibold">Maintenance</div>
                <div className="text-sm text-gray-500">
                  System monitoring & support
                </div>
              </div>
            </button>

            <button
              onClick={() => setRole("employee")}
              className={`p-4 rounded-lg border-2 transition-all ${
                role === "employee"
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
              }`}
            >
              <Users className="w-8 h-8 mb-2 mx-auto" />
              <div className="text-center">
                <div className="font-semibold">Employee</div>
                <div className="text-sm text-gray-500">
                  Standard workspace access
                </div>
              </div>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Department
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select department</option>
              <option value="engineering">Engineering</option>
              <option value="marketing">Marketing</option>
              <option value="sales">Sales</option>
              <option value="support">Support</option>
              <option value="finance">Finance</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !role}
          className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing...
            </div>
          ) : (
            "Continue to Dashboard"
          )}
        </button>
      </div>
    </div>
  );
}
