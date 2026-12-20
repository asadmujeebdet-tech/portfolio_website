/** Old Flask URLs keep working, so links already shared don't break. */
const moved = {
  "/about": "/",
  "/projects": "/#projects",
  "/experience": "/#experience",
  "/certifications": "/#credentials",
  "/volunteer": "/#volunteer",
  "/contact": "/#contact",
  "/static/Asad_Mujeeb_Resume.pdf": "/Asad_Mujeeb_Resume.pdf",
};

const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    const dev = process.env.NODE_ENV !== "production";
    // The contact form posts to FormSubmit; everything else is served from this site.
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://formsubmit.co",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; ");
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
