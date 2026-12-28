import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("tohoku");

export default function ShirangakeTohokuPage() {
  return <ShirangakeRegionView slug="tohoku" />;
}
