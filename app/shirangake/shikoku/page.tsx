import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("shikoku");

export default function ShirangakeShikokuPage() {
  return <ShirangakeRegionView slug="shikoku" />;
}
