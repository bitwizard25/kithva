import { data, type ActionFunctionArgs, type MetaFunction } from "react-router";
import { KithvaSite } from "../components/kithva-site";
import { appendWaitlistSubmission } from "../lib/google-sheets.server";
import { validateWaitlistFormData, type WaitlistActionResult } from "../lib/waitlist";

export const meta: MetaFunction = () => {
  const title = "Kithva — Travel Together, Without the Group Chat Chaos";
  const description =
    "Meet verified solo travelers, find your small group, and make weekend escapes from Hyderabad and Bengaluru happen.";
  const image = "/images/hampi-editorial.webp";
  const imageAlt = "Travelers overlooking Hampi boulder ridges at golden hour";

  return [
    { title },
    { name: "description", content: description },
    { name: "theme-color", content: "#0A1628" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Kithva" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];
};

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
