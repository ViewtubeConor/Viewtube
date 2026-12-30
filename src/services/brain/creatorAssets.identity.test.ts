// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest"
import { resetContentBuildRepositoryForTests } from "../asset-engine/ContentBuildRepository"
import { createVideoPackage } from "../video-package/packageValidation"
import {
  resetVideoPackageRepositoryForTests,
  saveVideoPackage,
} from "../video-package/VideoPackageRepository"
import { assertVideoPackageIdentityCurrent } from "./creatorAssets"

describe("metadata Video Package identity gate", () => {
  beforeEach(() => {
    resetVideoPackageRepositoryForTests()
    resetContentBuildRepositoryForTests()
  })

  it("accepts the exact active package identity and revision", () => {
    const saved = saveVideoPackage(createVideoPackage({
      id: "vp-metadata-identity",
      contentBuildId: "cb-metadata-identity",
      channelId: "channel-metadata-identity",
      projectId: "project-metadata-identity",
      workingTitle: "Metadata identity",
      format: "long",
    }))

    expect(() => assertVideoPackageIdentityCurrent({
      projectId: saved.projectId,
      contentBuildId: saved.contentBuildId,
      videoPackageId: saved.id,
      videoPackageVersion: saved.version,
      videoPackageContentBuildRevision: saved.contentBuildRevision,
      videoId: saved.videoId,
    })).not.toThrow()
  })

  it("rejects a package version that changed after the request was prepared", () => {
    const saved = saveVideoPackage(createVideoPackage({
      id: "vp-metadata-stale",
      contentBuildId: "cb-metadata-stale",
      channelId: "channel-metadata-stale",
      projectId: "project-metadata-stale",
      workingTitle: "Metadata stale",
      format: "long",
    }))

    expect(() => assertVideoPackageIdentityCurrent({
      projectId: saved.projectId,
      contentBuildId: saved.contentBuildId,
      videoPackageId: saved.id,
      videoPackageVersion: saved.version + 1,
      videoPackageContentBuildRevision: saved.contentBuildRevision,
    })).toThrow(/identity or revision changed/i)
  })

  it("fails closed when a partial package identity is supplied", () => {
    expect(() => assertVideoPackageIdentityCurrent({
      projectId: "project-metadata-missing",
      videoPackageVersion: 3,
    })).toThrow(/complete Video Package identity and version/i)
  })
})
