export default function AdminDashboard() {
    const sections = [
        {
            href: "/admin/dashboard",
            title: "Dashboard",
            description: "View key stats and reports",
        },
        {
            href: "/admin/blogs",
            title: "Blogs",
            description: "Manage blog posts and content",
        },
        {
            href: "/admin/appointments",
            title: "Appointments",
            description: "Manage patient appointments and schedules",
        },
        {
            href: "/admin/users",
            title: "Users",
            description: "Manage users and permissions",
        },
        {
            href: "/admin/settings",
            title: "Settings",
            description: "Configure application options",
        },
    ];


  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome, Admin!</h1>
      <p className="mb-8 text-lg text-gray-700">Choose a section to manage:</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl">
        {sections.map(({ href, title, description }) => (
          <a
            key={href}
            href={href}
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition text-center"
          >
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-gray-600">{description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
