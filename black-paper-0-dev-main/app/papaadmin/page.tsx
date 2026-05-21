import { getDBConnection } from "@/lib/db";
import { CookieConsent } from "@/entities/CookieConsent";

// Add this to make sure the page is dynamically rendered so it shows latest data
export const dynamic = 'force-dynamic';

export default async function PapaAdminDashboard() {
  const db = await getDBConnection();
  const consentRepo = db.getRepository(CookieConsent);
  
  const consents = await consentRepo.find({
    order: {
      createdAt: "DESC"
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Papa Admin Dashboard</h1>
            <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-semibold">
              Total Records: {consents.length}
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 border-b border-gray-200 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold">ID</th>
                  <th className="p-4 font-semibold">IP Address</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">User Agent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {consents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No data available
                    </td>
                  </tr>
                ) : (
                  consents.map((consent) => (
                    <tr key={consent.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-gray-900 font-medium">{consent.id}</td>
                      <td className="p-4 text-gray-600">{consent.ipAddress}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          consent.status === 'accepted' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {consent.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600 text-sm">
                        {new Date(consent.createdAt).toLocaleString()}
                      </td>
                      <td className="p-4 text-gray-500 text-xs truncate max-w-xs" title={consent.userAgent}>
                        {consent.userAgent}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
