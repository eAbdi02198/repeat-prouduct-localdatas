import React from 'react';
import { Paper, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {data} from '../data'


export default function SalesChart() {
  return (
    <Paper elevation={9} style={{ padding: 20, margin: 20 }}>
      <Typography variant="h6" gutterBottom>
        نمودار فروش ماهانه
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="#1976d2" activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="profit" stroke="#388e3c" />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
}
