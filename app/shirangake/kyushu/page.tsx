import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("kyushu");

export default function ShirangakeKyushuPage() {
  return <ShirangakeRegionView slug="kyushu" />;
}
