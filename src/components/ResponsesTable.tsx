interface Response {
  id: number;
  date: string;
  name: string;
  company: string;
  sector: string;
  clarity: string;
  nps: number;
}

interface ResponsesTableProps {
  data: Response[];
}

export default function ResponsesTable({ data }: ResponsesTableProps) {
  const getNPSColor = (nps: number) => {
    if (nps >= 9) return 'bg-green-100 text-green-800';
    if (nps >= 7) return 'bg-blue-100 text-blue-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              Data
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              Nome
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              Empresa
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              Setor
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              Clareza
            </th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
              NPS
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((response) => (
            <tr
              key={response.id}
              className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
            >
              <td className="py-3 px-4 text-sm text-slate-600">
                {response.date}
              </td>
              <td className="py-3 px-4 text-sm font-medium text-slate-800">
                {response.name}
              </td>
              <td className="py-3 px-4 text-sm text-slate-600">
                {response.company}
              </td>
              <td className="py-3 px-4 text-sm text-slate-600">
                {response.sector}
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                  {response.clarity}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getNPSColor(response.nps)}`}>
                  {response.nps}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
