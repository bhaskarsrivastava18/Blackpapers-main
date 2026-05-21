import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Briefcase, CheckSquare, IndianRupee, Clock, Upload, ArrowRight } from "lucide-react"

const tasks = [
  { id: "TSK-892", client: "TechNova Solutions", service: "Private Limited Company Registration", status: "In Progress", deadline: "Oct 28, 2024", progress: 65 },
  { id: "TSK-893", client: "GreenEarth NGO", service: "Section 8 Registration", status: "Action Required", deadline: "Oct 20, 2024", progress: 40 },
  { id: "TSK-894", client: "Apex Retail", service: "GST Registration", status: "Completed", deadline: "Oct 18, 2024", progress: 100 },
]

const payouts = [
  { id: "PAY-101", date: "Oct 15, 2024", amount: "₹4,500", status: "Processed" },
  { id: "PAY-102", date: "Oct 01, 2024", amount: "₹8,200", status: "Processed" },
  { id: "PAY-103", date: "Upcoming", amount: "₹3,100", status: "Pending" },
]

export default function SarthiDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back, Ramesh! 🚀</h1>
        <p className="text-slate-500 mt-2 text-lg">Here's what's on your desk today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-accent shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
            <Briefcase className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">2 approaching deadline</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckSquare className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground mt-1">+3 this month</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-yellow-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Turnaround</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2 Days</div>
            <p className="text-xs text-muted-foreground mt-1">Top 10% of Sarthies!</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-blue-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <IndianRupee className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1.2L</div>
            <p className="text-xs text-muted-foreground mt-1">Lifetime earnings</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Work Allocated</CardTitle>
            <CardDescription>Your current queue of client assignments.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {tasks.map((task) => (
                <div key={task.id} className="flex flex-col space-y-3 border border-slate-100 bg-slate-50 p-4 rounded-xl shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-slate-900">{task.service}</div>
                      <div className="text-sm text-slate-500 font-medium">{task.client} <span className="mx-2 text-slate-300">•</span> Task: {task.id}</div>
                    </div>
                    <Badge variant={task.status === "Completed" ? "default" : task.status === "Action Required" ? "destructive" : "secondary"} className="whitespace-nowrap">
                      {task.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-slate-500 mb-1">
                        <span>Progress</span>
                        <span>{task.progress}%</span>
                      </div>
                      <Progress value={task.progress} className="h-2" />
                    </div>
                    <div className="text-xs font-semibold px-2 py-1 bg-white rounded border flex items-center gap-1">
                      <Clock className="w-3 h-3 text-red-500" />
                      {task.deadline}
                    </div>
                  </div>

                  {task.status !== "Completed" && (
                    <div className="flex justify-end gap-3 mt-2 pt-2 border-t border-slate-200">
                      <Button size="sm" variant="outline" className="text-slate-600 bg-white">View Details</Button>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-white gap-2">
                        <Upload className="w-4 h-4" /> Deliver Work
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-accent hover:text-accent hover:bg-accent/10">View All Tasks <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Payouts</CardTitle>
            <CardDescription>Your earnings summary.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payouts.map((payout, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <div className="font-medium text-slate-900">{payout.date}</div>
                      <div className="text-xs text-slate-500">{payout.status}</div>
                    </TableCell>
                    <TableCell className="text-right font-bold text-slate-700">{payout.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Button variant="outline" className="w-full mt-6 text-accent border-accent hover:bg-accent hover:text-white">Withdraw Funds</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
