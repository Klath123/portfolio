import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const apiResponse = {
  fields: [
    { id: "a", label: "Date", type: "string" },
    { id: "b", label: "Zone", type: "string" },
    { id: "c", label: "Centre", type: "string" },
    { id: "d", label: "Price", type: "string" },
  ],
  data: [
    ["06-01-22", "1", "HISAR", "525"],
    ["06-01-22", "1", "KARNAL", "550"],
    ["06-01-22", "1", "SHIMLA", "725"],
    ["07-01-22", "1", "AMBALA", "540"],
    ["07-01-22", "1", "ROHTAK", "515"],
    ["07-01-22", "1", "PANIPAT", "530"],
    ["08-01-22", "2", "DELHI", "600"],
    ["08-01-22", "2", "GURGAON", "585"],
    ["08-01-22", "2", "FARIDABAD", "570"],
    ["09-01-22", "2", "NOIDA", "590"],
    ["09-01-22", "2", "GHAZIABAD", "580"],
    ["10-01-22", "3", "JAIPUR", "610"],
    ["10-01-22", "3", "ALWAR", "595"],
    ["10-01-22", "3", "SIKAR", "605"],
    ["11-01-22", "3", "AJMER", "620"],
    ["11-01-22", "3", "KOTA", "630"],
    ["12-01-22", "4", "BHOPAL", "640"],
    ["12-01-22", "4", "INDORE", "650"],
    ["12-01-22", "4", "UJJAIN", "635"],
    ["13-01-22", "4", "GWALIOR", "625"],
    ["13-01-22", "4", "JABALPUR", "660"],
    ["14-01-22", "5", "LUCKNOW", "670"],
    ["14-01-22", "5", "KANPUR", "665"],
    ["14-01-22", "5", "AGRA", "680"],
    ["15-01-22", "5", "MEERUT", "655"],
    ["15-01-22", "5", "ALIGARH", "645"],
    ["16-01-22", "6", "PATNA", "690"],
    ["16-01-22", "6", "GAYA", "675"],
    ["16-01-22", "6", "MUZAFFARPUR", "685"],
    ["17-01-22", "6", "BHAGALPUR", "700"],
    ["17-01-22", "6", "DARBHANGA", "695"],
    ["18-01-22", "7", "KOLKATA", "720"],
    ["18-01-22", "7", "HOWRAH", "710"],
    ["18-01-22", "7", "DURGAPUR", "705"],
    ["19-01-22", "7", "ASANSOL", "715"],
    ["19-01-22", "7", "SILIGURI", "725"],
    ["20-01-22", "8", "MUMBAI", "750"],
    ["20-01-22", "8", "PUNE", "740"],
    ["20-01-22", "8", "NASHIK", "730"],
    ["21-01-22", "8", "AURANGABAD", "735"],
    ["21-01-22", "8", "NAGPUR", "745"],
    ["22-01-22", "9", "HYDERABAD", "760"],
    ["22-01-22", "9", "WARANGAL", "755"],
    ["22-01-22", "9", "KARIMNAGAR", "750"],
    ["23-01-22", "9", "NALGONDA", "745"],
    ["23-01-22", "9", "KHAMMAM", "765"],
  ],
};

export default function CropPriceTable() {
  const { fields, data } = apiResponse;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <Card className="max-w-6xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-slate-800">
            Crop Market Prices
          </CardTitle>
          <p className="text-sm text-slate-500">
            Daily crop prices by zone and centre
          </p>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader className="bg-slate-100">
                <TableRow>
                  {fields.map((field) => (
                    <TableHead
                      key={field.id}
                      className="font-semibold text-slate-700"
                    >
                      {field.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                {data.map((row, rowIndex) => (
                  <TableRow
                    key={rowIndex}
                    className="hover:bg-slate-50 transition"
                  >
                    {row.map((cell, cellIndex) => (
                      <TableCell
                        key={cellIndex}
                        className={`${
                          fields[cellIndex].label === "Price"
                            ? "font-medium text-emerald-600"
                            : "text-slate-700"
                        }`}
                      >
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


