import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "EasyJobs",
    short_name: "EasyJobs",
    description: "Every internship and job. The minute it's posted.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2b5cff",
    categories: ["business", "education"],
    icons: [
      { src: "/icons/icon-192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
    shortcuts: [
      { name: "All jobs", short_name: "Jobs", description: "Browse every open role, newest first", url: "/jobs?sort=newest" },
      { name: "Internships", short_name: "Internships", description: "Internships and stipend roles", url: "/internships" },
      { name: "Saved jobs", short_name: "Saved", description: "Your saved jobs and application tracker", url: "/saved" },
    ],
  };
}
