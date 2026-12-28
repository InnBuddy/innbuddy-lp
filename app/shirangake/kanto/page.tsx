import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("kanto");

export default function ShirangakeKantoPage() {
  return <ShirangakeRegionView slug="kanto" />;
}
