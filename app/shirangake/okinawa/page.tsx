import type { Metadata } from "next";
import ShirangakeRegionView from "../_components/ShirangakeRegionView";
import { buildShirangakeRegionMetadata } from "@/data/shirangake-regions";

export const metadata: Metadata = buildShirangakeRegionMetadata("okinawa");

export default function ShirangakeOkinawaPage() {
  return <ShirangakeRegionView slug="okinawa" />;
}
