import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("hokkaido");

export default function ShirangakeHokkaidoPage() {
  return <ShirangakeRegionView slug="hokkaido" />;
}
