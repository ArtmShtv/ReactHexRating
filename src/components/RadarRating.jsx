import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from "recharts";

export default function ReviewChart({ review }) {
  const data = [
    { subject: "Price", value: review.price_rating },
    { subject: "Quality", value: review.quality_rating },
    { subject: "Function", value: review.functionality_rating },
    { subject: "Design", value: review.design_rating },
    { subject: "Brand", value: review.brand_rating },
    { subject: "Ergonomics", value: review.ergonomics_rating },
  ];

  return (
    <RadarChart width={400} height={400} data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="subject" />
      <PolarRadiusAxis domain={[0, 5]} />
      <Radar 
        dataKey="value" 
        stroke="#6366f1"
        fill="#6366f1"
        fillOpacity={0.35}
      />
    </RadarChart>
  );
}