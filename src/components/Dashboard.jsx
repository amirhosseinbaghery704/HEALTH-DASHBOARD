import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  BarChart, Bar,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

export default function Dashboard() {
  const [heartRate, setHeartRate] = useState([]);
  const [bloodOxygen, setBloodOxygen] = useState([]);
  const [fatigue, setFatigue] = useState([]);
  const [activity, setActivity] = useState([]);
  const [specialStatus, setSpecialStatus] = useState([]);

  // دریافت دیتا از API
  useEffect(() => {
    fetch("http://localhost:5000/heartRate").then(res => res.json()).then(setHeartRate);
    fetch("http://localhost:5000/bloodOxygen").then(res => res.json()).then(setBloodOxygen);
    fetch("http://localhost:5000/fatigue").then(res => res.json()).then(setFatigue);
    fetch("http://localhost:5000/activity").then(res => res.json()).then(setActivity);
    fetch("http://localhost:5000/specialStatus").then(res => res.json()).then(setSpecialStatus);
  }, []);

  return (
    <div class="grid grid-cols-3 gap-4 p-6 bg-gray-900 min-h-screen text-white">
      {/* Heart Rate */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow">
        <h2 className="text-lg mb-2">Heart Rate</h2>
        <LineChart width={300} height={150} data={heartRate}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#f87171" />
        </LineChart>
      </div>

      {/* Blood Oxygen */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow">
        <h2 className="text-lg mb-2">Blood Oxygen</h2>
        <LineChart width={300} height={150} data={bloodOxygen}>
          <XAxis dataKey="time" />
          <YAxis domain={[96, 100]} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#60a5fa" />
        </LineChart>
      </div>

      {/* Fatigue */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow">
        <h2 className="text-lg mb-2">Fatigue</h2>
        <LineChart width={300} height={150} data={fatigue}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#34d399" />
        </LineChart>
      </div>

      {/* Activity */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow col-span-2">
        <h2 className="text-lg mb-2">Time in Each Activity</h2>
        <BarChart width={500} height={200} data={activity}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="minutes" fill="#fbbf24" />
        </BarChart>
      </div>

      {/* Special Status */}
      <div className="bg-gray-800 p-4 rounded-2xl shadow">
        <h2 className="text-lg mb-2">Special Status</h2>
        <RadarChart cx={150} cy={125} outerRadius={100} width={300} height={250} data={specialStatus}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 1]} />
          <Radar name="Status" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
        </RadarChart>
      </div>
    </div>
  );
}
