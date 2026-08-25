import { createFileRoute } from "@tanstack/react-router";
import Home from "@/pages/Home";

const title = "Equalyz Crowd — Earn Money Building African Language AI";
const description =
  "Complete simple text, image, video and audio tasks in your local language and get paid. Join the largest hyper local dataset for Africa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Home,
});
