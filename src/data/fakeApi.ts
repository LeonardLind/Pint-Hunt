import { Bar } from "../types"; // import the shared Bar type
import { barsData } from "./bars";

// Simulate fetching bars with a delay
export function fetchBars(): Promise<Bar[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(barsData);
    }, 500); // 500ms delay to simulate network
  });
}
