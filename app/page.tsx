"use client";

import { ShellProvider, useShell } from "@/components/shell/shell-context";
import { Sidebar } from "@/components/shell/sidebar";
import { Header } from "@/components/shell/header";
import { BoxesScreen } from "@/components/screens/boxes-screen";
import { SchemeScreen } from "@/components/screens/scheme-screen";
import { FilialsScreen } from "@/components/screens/filials-screen";
import { UsersScreen } from "@/components/screens/users-screen";
import { OfertsScreen } from "@/components/screens/oferts-screen";
import { PaymentsScreen } from "@/components/screens/payments-screen";
import { TariffsScreen } from "@/components/screens/tariffs-screen";
import { DevicesScreen } from "@/components/screens/devices-screen";
import { LogsScreen } from "@/components/screens/logs-screen";
import { IndexationsScreen } from "@/components/screens/indexations-screen";

function Screens() {
  const { section } = useShell();

  switch (section) {
    case "boxes":
      return <BoxesScreen />;
    case "scheme":
      return <SchemeScreen />;
    case "filials":
      return <FilialsScreen />;
    case "users":
      return <UsersScreen />;
    case "oferts":
      return <OfertsScreen />;
    case "payments":
      return <PaymentsScreen />;
    case "tariffs":
      return <TariffsScreen />;
    case "devices":
      return <DevicesScreen />;
    case "logs":
      return <LogsScreen />;
    case "indexations":
      return <IndexationsScreen />;
    default:
      return <BoxesScreen />;
  }
}

export default function Home() {
  return (
    <ShellProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />
          <main className="custom-scroll flex-1 overflow-y-auto p-6">
            <Screens />
          </main>
        </div>
      </div>
    </ShellProvider>
  );
}