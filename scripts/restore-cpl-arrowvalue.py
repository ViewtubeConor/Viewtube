from pathlib import Path

path = Path("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")
src = path.read_text()
old = """  const [migrationVideoId, setMigrationVideoId] = React.useState(\"video-1\")\n  const migrationVideos = ["""
new = """  const [migrationVideoId, setMigrationVideoId] = React.useState(\"video-1\")\n  const [arrowValue, setArrowValue] = React.useState(\"ONE\")\n  const [sideValue, setSideValue] = React.useState(\"LOW\")\n  const [counterValue, setCounterValue] = React.useState(24)\n  const options = [\"ONE\", \"TWO\", \"THREE\"] as const\n  const migrationVideos = ["""
if "const [arrowValue, setArrowValue]" in src:
    print("already applied")
elif old not in src:
    raise SystemExit("anchor not found")
else:
    path.write_text(src.replace(old, new, 1))
    print("patched", path)
