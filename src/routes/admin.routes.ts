const prefix = "/admin";

export const adminRoutes = [
  {
    title: "Administration",
    items: [
      {
        title: "Executive Overview",
        url: `${prefix}`,
      },
      {
        title: "Doctor Approvals",
        url: `${prefix}/approve-doctor`,
      },
      {
        title: "All Appointments",
        url: `${prefix}/appointments`,
      },
      {
        title: "All Schedules",
        url: `${prefix}/schedules`,
      },
      {
        title: "Payments & Invoices",
        url: `${prefix}/payments`,
      },
    ],
  },
  {
    title: "System Navigation",
    items: [
      {
        title: "Public Directory",
        url: "/doctors",
      },
    ],
  },
];
