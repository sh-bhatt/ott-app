'use client';

import { useTheme } from "../Providers";

export default function Loading() {
  const { isDarkTheme } = useTheme();

  return (
    <div>Loading...</div>
  );
}