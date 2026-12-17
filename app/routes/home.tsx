import { type MetaFunction } from "react-router";
import { KithvaSite } from "../components/kithva-site";

export const meta: MetaFunction = () => [
  { title: "Kithva — Weekend trips, made together" },
  { name: "description", content: "Meet verified solo travelers, find your small group, and make weekend escapes from Hyderabad and Bengaluru happen." },
  { name: "theme-color", content: "#0A1628" },
];

export default function Home() {
  return <KithvaSite />;
}
