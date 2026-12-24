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
      {
        title: "My Payments",
        url: `${prefix}/payments`,
      },
      {
        title: "Profile Settings",
        url: `${prefix}/profile`,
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
