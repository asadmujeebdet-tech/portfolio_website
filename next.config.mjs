/** Old Flask URLs keep working, so links already shared don't break. */
const moved = {
  "/about": "/#about",
  "/projects": "/#projects",
  "/experience": "/#experience",
  "/certifications": "/#credentials",
  "/volunteer": "/#volunteer",
  "/contact": "/#contact",
  "/static/Asad_Mujeeb_Resume.pdf": "/Asad_Mujeeb_Resume.pdf",
};

export default {
  poweredByHeader: false,
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
