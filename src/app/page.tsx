'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  // 🔹 Mock data simulating a logged-in student
  const [mockUser] = useState({
    name: 'John Doe',
    role: 'student',
    email: 'john@student.com',
  });

  const [loading, setLoading] = useState(true);
  const [redirected, setRedirected] = useState(false);

  useEffect(() => {
    // Simulate loading & redirect delay
    const timer = setTimeout(() => {
      setLoading(false);
      if (mockUser && mockUser.role === 'student') {
        // Instead of router.replace(), just show design for student dashboard
        setRedirected(true);
      } else {
        // For non-students, simulate going to /courses (design only)
        router.replace('/courses');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [mockUser, router]);

  // 🔸 Loading Screen
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground text-sm">Checking your student access...</p>
        </div>
      </div>
    );
  }

  // 🔸 Mock Student Dashboard Design
  if (redirected) {
    return (
      <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-semibold mb-2">
          Welcome back, <span className="text-primary">{mockUser.name}</span> 👋
        </h1>
        <p className="text-muted-foreground mb-6">
          You’re logged in as a <strong>{mockUser.role}</strong>.
        </p>

        <div className="bg-card border rounded-2xl p-6 shadow-md w-full max-w-md">
          <h2 className="text-xl font-semibold mb-2">Student Dashboard</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Access your courses, progress, and certificates below.
          </p>

          <div className="space-y-3 text-left">
            <div className="p-3 rounded-md bg-muted/40 hover:bg-muted transition">
              <h3 className="font-medium">📘 My Courses</h3>
              <p className="text-xs text-muted-foreground">
                Continue learning where you left off.
              </p>
            </div>

            <div className="p-3 rounded-md bg-muted/40 hover:bg-muted transition">
              <h3 className="font-medium">🏆 Achievements</h3>
              <p className="text-xs text-muted-foreground">
                Track your completed milestones.
              </p>
            </div>

            <div className="p-3 rounded-md bg-muted/40 hover:bg-muted transition">
              <h3 className="font-medium">📊 Progress Reports</h3>
              <p className="text-xs text-muted-foreground">
                View your learning statistics and certificates.
              </p>
            </div>
          </div>

          <button
            onClick={() => alert('Explore courses')}
            className="mt-6 w-full bg-primary text-primary-foreground font-medium py-2.5 rounded-lg hover:bg-primary/90 transition"
          >
            Go to Courses
          </button>
        </div>
      </div>
    );
  }

  return null;
}
