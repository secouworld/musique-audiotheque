"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { describeFiles, formatBytes, toCsv } = require("../src/batch.js");

test("summarizes only file names and sizes and marks extensions as indicative", () => {
  assert.deepEqual(describeFiles([
    { name: "album.flac", size: 2048 },
    { name: "unknown.bin", size: 0 },
  ]), [
    { id: "0:album.flac:2048", name: "album.flac", extension: ".flac", format: "FLAC", sizeBytes: 2048, backupChecked: false, rightsChecked: false },
    { id: "1:unknown.bin:0", name: "unknown.bin", extension: ".bin", format: "À vérifier", sizeBytes: 0, backupChecked: false, rightsChecked: false },
  ]);
});

test("formats sizes and rejects invalid metadata", () => {
  assert.equal(formatBytes(1024), "1.0 Ko");
  assert.throws(() => formatBytes(-1), /nombre positif/);
});

test("exports UTF-8 CSV and neutralizes spreadsheet formulas", () => {
  const csv = toCsv([
    { name: '=cmd.exe', extension: ".mp3", format: "MP3", sizeBytes: 10, backupChecked: true, rightsChecked: false },
  ]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"'=cmd\.exe"/);
  assert.match(csv, /"Oui","Non"/);
});
