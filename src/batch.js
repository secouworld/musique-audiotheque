(function (root, factory) {
  const batch = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = batch;
  } else {
    root.AudioBatch = batch;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  const FORMATS = new Set([".aac", ".aiff", ".flac", ".m4a", ".mp3", ".ogg", ".opus", ".wav", ".wma"]);

  function formatBytes(value) {
    if (!Number.isFinite(value) || value < 0) {
      throw new Error("La taille du fichier doit être un nombre positif.");
    }
    if (value < 1024) return `${value} o`;
    const units = ["Ko", "Mo", "Go", "To"];
    let size = value / 1024;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    return `${size.toFixed(1)} ${units[unit]}`;
  }

  function describeFiles(files) {
    return Array.from(files, (file, index) => {
      const extension = file.name.includes(".")
        ? `.${file.name.split(".").pop().toLowerCase()}`
        : "";
      return {
        id: `${index}:${file.name}:${file.size}`,
        name: String(file.name),
        extension,
        format: FORMATS.has(extension) ? extension.slice(1).toUpperCase() : "À vérifier",
        sizeBytes: Number(file.size),
        backupChecked: false,
        rightsChecked: false,
      };
    });
  }

  function safeCsvValue(value) {
    const text = String(value ?? "");
    const safeText = /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function toCsv(rows) {
    const data = [
      ["Fichier", "Extension", "Type présumé", "Taille en octets", "Sauvegarde confirmée", "Droits vérifiés"],
      ...rows.map((row) => [
        row.name,
        row.extension,
        row.format,
        row.sizeBytes,
        row.backupChecked ? "Oui" : "Non",
        row.rightsChecked ? "Oui" : "Non",
      ]),
    ];
    return `\uFEFF${data.map((line) => line.map(safeCsvValue).join(",")).join("\r\n")}\r\n`;
  }

  return { describeFiles, formatBytes, toCsv };
});
