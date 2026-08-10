import { supabase } from "@/integrations/supabase/client";

export async function saveReport(clientName: string, reportType: string, dob: string, data: any) {
  try {
    // Report logging is only available for signed-in users; anonymous visitors
    // can still generate reports locally without persisting personal data.
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;

    await supabase.from("generated_reports").insert({
      client_name: clientName,
      report_type: reportType,
      dob,
      data,
    });
  } catch (e) {
    console.error("Failed to save report");
  }
}
