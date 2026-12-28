import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("kansai");

export default function ShirangakeKansaiPage() {
  return <ShirangakeRegionView slug="kansai" />;
}
