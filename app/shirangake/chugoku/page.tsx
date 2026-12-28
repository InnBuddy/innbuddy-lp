import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("chugoku");

export default function ShirangakeChugokuPage() {
  return <ShirangakeRegionView slug="chugoku" />;
}
