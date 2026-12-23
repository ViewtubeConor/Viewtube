import { describe, expect, it } from "vitest";
import { mapWithConcurrency } from "./simple-youtube.mjs";

describe("YouTube membership request concurrency", () => {
  it("runs independent lookups concurrently within the configured bound and preserves order", async () => {
    let active = 0;
    let maximumActive = 0;
    const values = await mapWithConcurrency([1, 2, 3, 4, 5, 6], 3, async (value) => {
      active += 1;
      maximumActive = Math.max(maximumActive, active);
      await new Promise((resolve) => setTimeout(resolve, 2));
      active -= 1;
      return value * 10;
    });

    expect(maximumActive).toBe(3);
    expect(values).toEqual([10, 20, 30, 40, 50, 60]);
  });
});
