import { Card, Select, Segmented } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";
import { useState } from "react";
import { formatDate } from "../../utils/helpers";
import { getGlucoseColor } from "../../utils/helpers";

function GlucoseChart({ data, period = "7d" }) {
  const [chartType, setChartType] = useState("line");
  const [showTarget, setShowTarget] = useState(true);

  const chartData =
    data?.glucoseData
      ?.map((reading) => ({
        date: formatDate(reading.date, "DD.MM"),
        time: reading.time,
        value: reading.value,
        mealType: reading.mealType,
        timestamp: new Date(reading.date).getTime(),
      }))
      .sort((a, b) => a.timestamp - b.timestamp) || [];

  const averageData =
    data?.averageGlucoseByDay
      ?.map((item) => ({
        date: formatDate(item.date, "DD.MM"),
        average: Math.round(item.average),
        timestamp: new Date(item.date).getTime(),
      }))
      .sort((a, b) => a.timestamp - b.timestamp) || [];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold">
            {data.date} {data.time}
          </p>
          <p className="text-lg" style={{ color: getGlucoseColor(data.value) }}>
            {data.value} mg/dL
          </p>
          {data.mealType && (
            <p className="text-sm text-gray-500">{data.mealType}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card
      title="Qon shakari grafigi"
      className="card-shadow"
      extra={
        <div className="flex items-center space-x-4">
          <Segmented
            value={chartType}
            onChange={setChartType}
            options={[
              { label: "Chiziqli", value: "line" },
              { label: "O'rtacha", value: "average" },
            ]}
          />
        </div>
      }
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
            <span>Maqsad (70-180)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2" />
            <span>Yuqori (&gt;180)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
            <span>Past (&lt;70)</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        {chartType === "line" ? (
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-700"
            />
            <XAxis
              dataKey="date"
              tick={{ fill: "currentColor" }}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis
              tick={{ fill: "currentColor" }}
              className="text-gray-600 dark:text-gray-400"
              domain={[0, 400]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />

            {showTarget && (
              <>
                <ReferenceLine
                  y={70}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  label="Past chegara"
                />
                <ReferenceLine
                  y={180}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  label="Yuqori chegara"
                />
              </>
            )}

            <Line
              type="monotone"
              dataKey="value"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Qon shakari (mg/dL)"
            />
          </LineChart>
        ) : (
          <AreaChart data={averageData}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-700"
            />
            <XAxis
              dataKey="date"
              tick={{ fill: "currentColor" }}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis
              tick={{ fill: "currentColor" }}
              className="text-gray-600 dark:text-gray-400"
              domain={[0, 400]}
            />
            <Tooltip />
            <Legend />

            {showTarget && (
              <>
                <ReferenceLine y={70} stroke="#f59e0b" strokeDasharray="3 3" />
                <ReferenceLine y={180} stroke="#f59e0b" strokeDasharray="3 3" />
              </>
            )}

            <Area
              type="monotone"
              dataKey="average"
              stroke="#0ea5e9"
              fill="#0ea5e9"
              fillOpacity={0.3}
              name="O'rtacha qon shakari (mg/dL)"
            />
          </AreaChart>
        )}
      </ResponsiveContainer>

      {data?.timeInRange && (
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {data.timeInRange.low}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Past (&lt;70)
            </div>
          </div>
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {data.timeInRange.target}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Maqsad (70-180)
            </div>
          </div>
          <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {data.timeInRange.high}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Yuqori (&gt;180)
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

export default GlucoseChart;
