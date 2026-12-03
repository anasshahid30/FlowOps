import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/customers", "/services", "/bookings", "/employees", "/tasks", "/payments"],
      },
    ],
    sitemap: "https://flowops.app/sitemap.xml",
  };
}
