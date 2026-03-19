
import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceShell } from "./workspace-shell";

export const metadata: Metadata = {
  title: "Nexus Wiki",
  description:
    "Payletter-inspired professional personal workspace for knowledge, tasks, and secure notes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <WorkspaceShell>{children}</WorkspaceShell>
      </body>
    </html>
  );
}
