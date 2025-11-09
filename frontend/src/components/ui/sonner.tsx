"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      style={
        {
          "--normal-bg": "#2E1C80",
          "--normal-text": "#A8FFF0",
          "--normal-border": "rgba(168, 255, 240, 0.3)",
        } as React.CSSProperties
      }
      toastOptions={{
        style: {
          background: "#2E1C80",
          border: "1px solid rgba(168, 255, 240, 0.3)",
          color: "#A8FFF0",
        },
        success: {
          iconTheme: {
            primary: "#FFC107",
            secondary: "#1E1E1E",
          },
          style: {
            background: "#2E1C80",
            border: "1px solid rgba(255, 193, 7, 0.4)",
            color: "#A8FFF0",
          },
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
