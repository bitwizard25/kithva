import { data, type ActionFunctionArgs, type MetaFunction } from "react-router";
import { KithvaSite } from "../components/kithva-site";
import { appendWaitlistSubmission } from "../lib/google-sheets.server";
import { validateWaitlistFormData, type WaitlistActionResult } from "../lib/waitlist";

export const meta: MetaFunction = () => [
  { title: "Kithva — Weekend trips, made together" },
  { name: "description", content: "Meet verified solo travelers, find your small group, and make weekend escapes from Hyderabad and Bengaluru happen." },
  { name: "theme-color", content: "#0A1628" },
];

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const validation = validateWaitlistFormData(formData);

  if (validation.fieldErrors || !validation.data) {
    return data<WaitlistActionResult>(
      { ok: false, fieldErrors: validation.fieldErrors },
      { status: 400 },
    );
  }

  try {
    await appendWaitlistSubmission(validation.data);
    return data<WaitlistActionResult>({
      ok: true,
      message: "You're on the early access list.",
      submitted: validation.data,
    });
  } catch (error) {
    console.error("Failed to save waitlist entry to Google Sheets:", error);
    return data<WaitlistActionResult>(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Could not save your request right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}

export default function Home() {
  return <KithvaSite />;
}
