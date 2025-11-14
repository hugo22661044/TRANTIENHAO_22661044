import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Tháng 1", doanhThu: 4000 },
  { name: "Tháng 2", doanhThu: 3000 },
  { name: "Tháng 3", doanhThu: 2000 },
  { name: "Tháng 4", doanhThu: 2780 },
  { name: "Tháng 5", doanhThu: 1890 },
  { name: "Tháng 6", doanhThu: 2390 },
  { name: "Tháng 7", doanhThu: 3490 },
];

export default function Dashboard() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ marginBottom: "20px" }}>📊 Bảng điều khiển</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <h3>Tổng sản phẩm</h3>
          <p>128</p>
        </div>
        <div style={cardStyle}>
          <h3>Người dùng</h3>
          <p>42</p>
        </div>
        <div style={cardStyle}>
          <h3>Doanh thu tháng</h3>
          <p>57.200.000₫</p>
        </div>
      </div>

      <div style={chartStyle}>
        <h2>Doanh thu theo tháng</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="doanhThu" fill="#9E2A2F" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const cardStyle = {
  flex: 1,
  minWidth: "200px",
  background: "white",
  borderRadius: "12px",
  padding: "20px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const chartStyle = {
  marginTop: "40px",
  background: "white",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
