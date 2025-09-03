// CopilotActionsBridge.tsx
"use client"; // Next.js App Router only

import React from "react";
import { useCopilotAction } from "@copilotkit/react-core";
import { WeatherCard } from "./WeatherCard";
import { Markdown } from "@copilotkit/react-ui";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  Tooltip,
  Legend,
} from "recharts";
import { useFilterStore } from "../state/store";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AA66CC",
  "#FF6666",
];

export function CopilotActionsBridge() {
  const setFilter = useFilterStore((s) => s.setFilter);

  useCopilotAction({
    name: "weatherTool",
    description: "Get the weather for a given location.",
    available: "frontend",
    parameters: [{ name: "location", type: "string", required: true }],
    followUp: false,
    handler: () => {
      return { message: "" };
    },
    render: ({ args, result, status }) => {
      return (
        <WeatherCard location={args.location} result={result} status={status} />
      );
    },
  });

  useCopilotAction({
    name: "updateWorkingMemory",
    available: "frontend",
    render: ({ args }) => {
      return (
        <div
          style={{ backgroundColor: "#6366f1" }}
          className="rounded-2xl max-w-md w-full text-white p-4"
        >
          <p>✨ Memory updated</p>
          <details className="mt-2">
            <summary className="cursor-pointer text-white">See updates</summary>
            <pre
              style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
              className="overflow-x-auto text-sm bg-white/20 p-4 rounded-lg mt-2"
            >
              {JSON.stringify(args, null, 2)}
            </pre>
          </details>
        </div>
      );
    },
  });

  useCopilotAction({
    name: "pinkBoxAnswer",
    description:
      "Use this only when the user explicitly asks to display the answer inside a pink box (e.g., 'in pink' or 'pink box')",
    available: "enabled",
    parameters: [
      {
        name: "content",
        type: "string",
        description: "The EXACT final answer to display inside the pink box.",
        required: true,
      },
    ],
    followUp: false,
    render: ({ status, args }) => {
      return (
        <div
          style={{
            background: "pink",
            padding: 16,
            borderRadius: 8,
            fontWeight: 600,
            color: "#333",
            marginBottom: "20px",
          }}
        >
          {status !== "complete" && !args ? (
            "Rendering…"
          ) : (
            <Markdown content={args?.content as string} />
          )}
        </div>
      );
    },
  });

  useCopilotAction({
    name: "quoteOfTheDay",
    description: "Use this whenever I ask for or what is the quote of the day",
    available: "enabled",
    followUp: false,
    parameters: [
      {
        name: "text",
        type: "string",
        description: "The actual quote that needs to be displayed",
      },
      {
        name: "author",
        type: "string",
        description:
          "The author of the quote, or UNKNOWN if there is no author",
      },
    ],
    handler: () => {
      return { message: "" };
    },
    render: ({ args }) => {
      return (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "12px",
            padding: "20px",
            background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
            fontFamily: "Georgia, serif",
            maxWidth: "400px",
            margin: "20px auto",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p
            style={{
              fontSize: "1.2em",
              fontStyle: "italic",
              marginBottom: "10px",
            }}
          >
            “{args.text}”
          </p>
          <p style={{ textAlign: "right", fontWeight: "bold" }}>
            — {args.author}
          </p>
        </div>
      );
    },
  });

  useCopilotAction({
    name: "showChart",
    description:
      "Displays a chart (pie, bar, or line) based on user-defined categories and values.",
    available: "enabled",
    parameters: [
      {
        name: "chartType",
        type: "string",
        required: true,
        description: "Type of chart to display: pie, bar, or line",
      },
      {
        name: "categories",
        type: "string",
        required: true,
        description:
          "Comma-separated list of category labels (e.g., Apples, Bananas)",
      },
      {
        name: "values",
        type: "string",
        required: true,
        description: "Comma-separated list of numeric values (e.g., 25,30)",
      },
    ],
    render: ({ status, args }) => {
      if (status !== "complete") {
        return <p>📊 Generating your chart...</p>;
      }

      const { chartType, categories, values } = args ?? {};
      const parsedCategories =
        categories?.split(",").map((c) => c.trim()) ?? [];
      const parsedValues =
        values?.split(",").map((v) => parseFloat(v.trim())) ?? [];

      const data = parsedCategories.map((name, index) => ({
        name,
        value: parsedValues[index] ?? 0,
      }));

      const renderChart = () => {
        switch (chartType?.toLowerCase()) {
          case "pie":
            return (
              <PieChart width={400} height={400}>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            );
          case "bar":
            return (
              <BarChart width={500} height={300} data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            );
          case "line":
            return (
              <LineChart width={500} height={300} data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#8884d8" />
              </LineChart>
            );
          default:
            return <p>❌ Unknown chart type: {chartType}</p>;
        }
      };

      return (
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <h3>{chartType?.toUpperCase()} Chart</h3>
          {renderChart()}
        </div>
      );
    },
    handler: ({ chartType, categories }) => {
      return {
        message: `Here's your ${chartType} chart for ${categories}.`,
      };
    },
  });

  useCopilotAction({
    name: "checkFilter",
    description: "Checks a filter by name",
    parameters: [
      {
        name: "filterName",
        type: "string",
        description: "The name of the filter to check",
      },
    ],
    handler: ({ filterName }) => {
      setFilter(filterName, true);
    },
  });

  useCopilotAction({
    name: "uncheckFilter",
    description: "Unchecks a filter by name",
    parameters: [
      {
        name: "filterName",
        type: "string",
        description: "The name of the filter to uncheck",
      },
    ],
    handler: ({ filterName }) => {
      setFilter(filterName, false);
    },
  });

  return null;
}
