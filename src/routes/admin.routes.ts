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
