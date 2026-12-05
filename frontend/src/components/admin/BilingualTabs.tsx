"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/**
 * EN / বাংলা tabs for forms. Both panels stay mounted (forceMount) and are only hidden,
 * so the inactive language's fields are still submitted with the form.
 */
export function BilingualTabs({ en, bn }: { en: React.ReactNode; bn: React.ReactNode }) {
  return (
    <Tabs defaultValue="en">
      <TabsList>
        <TabsTrigger value="en">English</TabsTrigger>
        <TabsTrigger value="bn" lang="bn">
          বাংলা
        </TabsTrigger>
      </TabsList>
      <TabsContent value="en" forceMount className="flex flex-col gap-5 data-[state=inactive]:hidden">
        {en}
      </TabsContent>
      <TabsContent value="bn" forceMount lang="bn" className="flex flex-col gap-5 data-[state=inactive]:hidden">
        {bn}
      </TabsContent>
    </Tabs>
  );
}
