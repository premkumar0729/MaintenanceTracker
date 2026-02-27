import { useState, useEffect } from "react";

export function useAdminProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile");
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);

          // Redirect if not admin
          if (data.user?.role && data.user.role !== "admin") {
            window.location.href = `/${data.user.role}`;
          }
        } else if (response.status === 401) {
          window.location.href = "/account/signin";
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, []);

  return { user };
}
