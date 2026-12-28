import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("chubu");

export default function ShirangakeChubuPage() {
  return <ShirangakeRegionView slug="chubu" />;
}
