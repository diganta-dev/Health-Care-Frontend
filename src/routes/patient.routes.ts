const prefix = "/dashboard";

export const patientRoutes = [
  {
    title: "Patient Care",
    items: [
      {
        title: "Overview",
        url: `${prefix}`,
      },
      {
        title: "My Appointments",
        url: `${prefix}/my-appointments`,
      },
    ],
  },
  {
    title: "Find Care",
    items: [
      {
        title: "Browse Specialists",
        url: "/doctors",
      },
    ],
  },
];
