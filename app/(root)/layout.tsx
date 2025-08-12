import React from "react";
import Sidebar from "@/components/Sidebar";
import MobileNavigation from "@/components/MobileNavigation";
import Header from "@/components/Header";
import { getCurrentUser } from "@/lib/actions/user.actions";
import { redirect } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";

export const dynamic = "force-dynamic"; // for SSR

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const currentUser = await getCurrentUser();

  if (!currentUser) return redirect("/sign-in");

  return (
    <main className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar - Desktop */}
      <Sidebar
        fullName={currentUser.fullName}
        avatar={currentUser.avatar}
        email={currentUser.email}
      />

      {/* Right Side Content */}
      <section className="flex h-full flex-1 flex-col overflow-hidden">
        {/* Mobile Nav + Header */}
        <MobileNavigation
          $id={currentUser.$id}
          accountId={currentUser.accountId}
          fullName={currentUser.fullName}
          avatar={currentUser.avatar}
          email={currentUser.email}
        />

        <Header userId={currentUser.$id} accountId={currentUser.accountId} />

        {/* Main Content Area */}
        <div className="main-content flex-1 overflow-y-auto p-4">
          {children}
        </div>
      </section>

      <Toaster />
    </main>
  );
};

export default Layout;
