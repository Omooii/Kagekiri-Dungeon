#!/usr/bin/env python3
"""Deploy Kagekiri PWA to Vercel production via the Muse Vercel connector.

The connector takes --arguments-json as ONE shell argument, so any file
whose base64 exceeds ~128 KB fails with "Argument list too long"
(index.html is 414 KB, several assets/OSTs are bigger). Proven fix from
the first deploy: every file >80,000 bytes is split into .partNNN chunks
under src/, a generated src/build.sh reassembles them into dist/ during
the Vercel build (rootDirectory=src, outputDirectory=dist).
Chunks already uploaded (SHA1 in .vercel-uploaded.json) are referenced
by sha+size instead of re-uploaded.
"""
import base64, hashlib, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
TEAM = "team_M92ZOC649oPsiI58fjl06y8C"
PROJECT = "prj_H4ajisyDCvpJHFuB8MVhbcRwHQsX"
VERCEL = "/opt/hatch/bin/vercel"
PART = 80_000
CACHE_FILE = os.path.join(ROOT, ".vercel-uploaded.json")

def call(name, args):
    payload = json.dumps(args)
    assert len(payload) < 120_000, f"{name} payload {len(payload)} too long"
    r = subprocess.run([VERCEL, "call-tool", "--name", name,
                        "--arguments-json", payload],
                       capture_output=True, text=True)
    if r.returncode != 0 or '"isError":true' in r.stdout:
        print(name, "FAILED", r.returncode, r.stdout[:3000], r.stderr[:1000])
        sys.exit(1)
    return r.stdout

known = set(json.load(open(CACHE_FILE))) if os.path.exists(CACHE_FILE) else set()
files, build_lines = [], ["#!/bin/bash", "set -e", "rm -rf dist", "mkdir -p dist"]

def add(rel, data):
    sha, size = hashlib.sha1(data).hexdigest(), len(data)
    if sha not in known:
        call("upload_file", {"teamId": TEAM, "xVercelDigest": sha,
                             "contentLength": size,
                             "requestBody": base64.b64encode(data).decode()})
        known.add(sha)
        print("uploaded", rel, size)
    files.append({"file": f"src/{rel}", "sha": sha, "size": size})

site = ["index.html", "sw.js", "manifest.webmanifest", "vercel.json"]
for d in ["icons", "assets"]:
    site += [f"{d}/{f}" for f in sorted(os.listdir(os.path.join(ROOT, d)))]

for rel in site:
    data = open(os.path.join(ROOT, rel), "rb").read()
    dest_dir = os.path.dirname(rel)
    if len(data) > PART:
        chunks = [data[i:i + PART] for i in range(0, len(data), PART)]
        names = []
        for i, chunk in enumerate(chunks):
            name = f"{rel}.part{i:03d}"
            add(name, chunk)
            names.append(f'"{name}"')
        build_lines.append(
            f'mkdir -p "dist/{dest_dir}" && cat ' + " ".join(names) +
            f' > "dist/{rel}"')
    else:
        add(rel, data)
        build_lines.append(
            f'mkdir -p "dist/{dest_dir}" && cp "{rel}" "dist/{rel}"')

add("build.sh", ("\n".join(build_lines) + "\n").encode())
json.dump(sorted(known), open(CACHE_FILE, "w"))
print(f"{len(files)} files in deployment")

out = call("create_deployment", {
    "teamId": TEAM, "forceNew": "1",
    "requestBody": {
        "name": "kagekiri-dungeon", "project": PROJECT,
        "target": "production", "files": files,
        "projectSettings": {
            "framework": None, "rootDirectory": "src",
            "buildCommand": "bash build.sh", "installCommand": "true",
            "outputDirectory": "dist",
        }}})
print(out[:6000])
