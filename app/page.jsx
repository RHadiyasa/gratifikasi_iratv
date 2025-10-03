"use client";
import { Button } from "@heroui/react";

export default function Page() {
  return (
    <div className="flex h-screen items-center justify-center bg-background text-foreground">
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-bold">Form Gratifikasi Inspektorat V</h1>

        <div className="flex gap-4 justify-center">
          <Button color="primary" variant="shadow">Primary</Button>
          <Button color="secondary" variant="shadow">Secondary</Button>
          <Button color="success" variant="shadow">Success</Button>
          <Button color="danger" variant="shadow">Danger</Button>
        </div>
      </div>
    </div>
  );
}
