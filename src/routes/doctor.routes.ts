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
        title: "Appointments",
        url: `${prefix}/appointments`,
      },
      {
        title: "Schedules & Availability",
        url: `${prefix}/schedules`,
      },
      {
        title: "Profile Settings",
        url: `${prefix}/profile`,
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
