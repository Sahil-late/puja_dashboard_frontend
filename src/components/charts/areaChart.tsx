import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";


export default function BookingChart({data}:{data:{ date: string; revenue: number; }[]}) {  
  return (
      <ResponsiveContainer width="95%" height="95%" className={'text-xs'}>
        <AreaChart data={data}>
          <defs>
            <linearGradient
              id="bookingGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#F97316"
                stopOpacity={0.6}
              />

              <stop
                offset="50%"
                stopColor="#FDBA74"
                stopOpacity={0.3}
              />

              <stop
                offset="100%"
                stopColor="#FFF7ED"
                stopOpacity={0.05}
              />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />
          <YAxis />

          <Tooltip />

          <Area
            type="linear"
            dataKey="revenue"
            stroke="#EA580C"
            strokeWidth={3}
            fill="url(#bookingGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
  );
}