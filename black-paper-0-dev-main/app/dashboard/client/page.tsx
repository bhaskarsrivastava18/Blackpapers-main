import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Clock, CheckCircle, AlertCircle, Download, Eye } from "lucide-react"

const assignments = [
  { id: "SRV-001", name: "Private Limited Company Registration", status: "In Progress", progress: 65, date: "Oct 15, 2024", assignedTo: "Ramesh Kumar (CA)" },
  { id: "SRV-002", name: "GST Registration", status: "Completed", progress: 100, date: "Oct 10, 2024", assignedTo: "Priya Sharma (CS)" },
  { id: "SRV-003", name: "Trademark Filing", status: "Pending Action", progress: 20, date: "Oct 22, 2024", assignedTo: "Amit Singh (Advocate)" },
]

const documents = [
  { name: "Certificate of Incorporation.pdf", type: "Registration", date: "Oct 24, 2024", status: "Ready" },
  { name: "GST_Certificate.pdf", type: "Taxation", date: "Oct 18, 2024", status: "Ready" },
  { name: "Board_Resolution_Draft.docx", type: "Compliance", date: "Oct 26, 2024", status: "Action Required" },
]

export default function ClientDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back, TechNova! 👋</h1>
        <p className="text-slate-500 mt-2 text-lg">Here's an overview of your active services and documents.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground mt-1">1 Pending your action</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">Since Jan 2024</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Documents</CardTitle>
            <FileText className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">Uploaded this week</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-blue-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <span className="font-bold text-blue-500">₹</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹45,200</div>
            <p className="text-xs text-muted-foreground mt-1">Lifetime value</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Active Assignments</CardTitle>
            <CardDescription>Track the progress of your ongoing services.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="flex flex-col space-y-2 border-b pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div className="font-medium text-slate-900">{assignment.name}</div>
                    <Badge variant={assignment.status === "Completed" ? "default" : assignment.status === "Pending Action" ? "destructive" : "secondary"}>
                      {assignment.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Sarthi: {assignment.assignedTo}</span>
                    <span>{assignment.progress}%</span>
                  </div>
                  <Progress value={assignment.progress} className="h-2" />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 text-primary border-primary hover:bg-primary hover:text-white">View All Services</Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
            <CardDescription>Your secure document vault.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="truncate max-w-[150px] sm:max-w-[200px]" title={doc.name}>{doc.name}</span>
                        {doc.status === "Action Required" && <AlertCircle className="w-4 h-4 text-red-500" />}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-500">{doc.date}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary"><Eye className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary"><Download className="w-4 h-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Button variant="outline" className="w-full mt-6 text-primary border-primary hover:bg-primary hover:text-white">Go to Vault</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
