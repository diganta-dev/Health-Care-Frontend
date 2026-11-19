const prefix = "/doctor";

export const doctorRoutes = [
  {
    title: "Clinical Practice",
    items: [
      {
        title: "Doctor Overview",
        url: `${prefix}`,
      },
      {
        title: "Schedules & Availability",
        url: `${prefix}/schedules`,
      },
    ],
  },
  {
    title: "Portal Links",
    items: [
      {
        title: "Doctors Directory",
        url: "/doctors",
      },
    ],
  },
];
