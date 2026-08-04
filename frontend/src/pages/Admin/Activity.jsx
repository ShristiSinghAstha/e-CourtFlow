import { Link } from 'react-router-dom';

const activityItems = [
  {
    id: 1,
    icon: '📋',
    title: 'New case filed',
    detail: 'Case #2024-0012 - Smith v. Jones',
    time: '2 hours ago',
  },
  {
    id: 2,
    icon: '👨‍⚖️',
    title: 'Judge assigned',
    detail: 'Hon. Robert Miller assigned to Case #2024-0010',
    time: '5 hours ago',
  },
  {
    id: 3,
    icon: '📅',
    title: 'Hearing scheduled',
    detail: 'Case #2024-0008 scheduled for March 15, 2024',
    time: 'Yesterday',
  },
  {
    id: 4,
    icon: '✅',
    title: 'Case closed',
    detail: 'Case #2024-0004 marked as closed successfully',
    time: '2 days ago',
  },
];

export default function Activity() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#2C3E50] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-2 text-white">
                ADMIN ACTIVITY
              </h1>
              <p className="text-[#C5A059] font-light">
                Recent administrative changes and system events
              </p>
            </div>
            <Link
              to="/admin"
              className="inline-flex items-center justify-center rounded bg-[#C5A059] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#8B4513]"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="rounded border border-[#E8E0D5] bg-[#F8F5F0]">
          <div className="border-b border-[#E8E0D5] p-6">
            <h2 className="text-2xl font-light text-[#2C3E50]">Recent Activity</h2>
            <p className="mt-2 text-sm text-[#5D6D7E]">
              All recent updates for cases, judges, and hearings.
            </p>
          </div>

          <div className="divide-y divide-[#E8E0D5]">
            {activityItems.map((item) => (
              <div key={item.id} className="flex flex-col gap-2 p-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                  <span className="text-2xl text-[#C5A059]">{item.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-[#2C3E50]">{item.title}</p>
                    <p className="text-sm text-[#5D6D7E]">{item.detail}</p>
                  </div>
                </div>
                <span className="text-sm text-[#5D6D7E]">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
