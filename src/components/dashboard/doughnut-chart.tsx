// "use client";
// import { useRef, useEffect } from "react";
// import { Chart } from "chart.js/auto";

// export default function DoughnutChart() {
//     const chartRef = useRef<HTMLCanvasElement>(null);

//     useEffect(() => {
//     if (chartRef.current) {
//         if (chartRef.current.chart) {
//             chartRef.current.chart.destroy();
//         }

//     const context = chartRef.current.getContext("2d");

//     const newChart = new Chart(context, {
//         type: "Doughnut",
//         data = {
//         labels: [
//             'Red',
//             'Blue',
//             'Yellow'
//         ],
//         datasets: [{
//             label: 'My First Dataset',
//             data: [300, 50, 100],
//             backgroundColor: [
//             'rgb(255, 99, 132)',
//             'rgb(54, 162, 235)',
//             'rgb(255, 205, 86)'
//             ],
//             hoverOffset: 4
//         }]
//         };