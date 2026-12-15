import { HandCoins, Users, Heart, Clock } from "lucide-react"
import StatCard from "../components/StatCard"
import PageHeader from "../components/PageHeader"

function Dashboard() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your donation system."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Donations"
          value="$12,500"
          icon={HandCoins}
        />

        <StatCard
          title="Registered Donors"
          value="248"
          icon={Users}
        />

        <StatCard
          title="Active Campaigns"
          value="8"
          icon={Heart}
        />

        <StatCard
          title="Pending Donations"
          value="15"
          icon={Clock}
        />
      </div>
    </div>
  )
}

export default Dashboard