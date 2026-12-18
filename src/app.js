"use strict";

const picker = document.querySelector("#audio-files");
const tableBody = document.querySelector("#file-rows");
const statusMessage = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
let rows = [];

function renderRows() {
  tableBody.replaceChildren();
  exportButton.disabled = rows.length === 0;

  if (!rows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.className = "empty-state";
    cell.textContent = "Sélectionnez des fichiers audio pour préparer la liste de contrôle.";
    row.append(cell);
    tableBody.append(row);
    return;
  }

  for (const file of rows) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("th");
    nameCell.scope = "row";
    nameCell.textContent = file.name;
    const typeCell = document.createElement("td");
    typeCell.textContent = `${file.format} · ${file.extension || "sans extension"}`;
    const sizeCell = document.createElement("td");
    sizeCell.textContent = AudioBatch.formatBytes(file.sizeBytes);
    row.append(nameCell, typeCell, sizeCell);

    for (const [key, label] of [
      ["backupChecked", "Sauvegarde confirmée"],
      ["rightsChecked", "Droits vérifiés"],
    ]) {
      const cell = document.createElement("td");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = file[key];
      checkbox.setAttribute("aria-label", `${label} : ${file.name}`);
      checkbox.addEventListener("change", () => {
        file[key] = checkbox.checked;
        statusMessage.textContent = "Votre liste de contrôle a été mise à jour.";
      });
      cell.append(checkbox);
      row.append(cell);
    }
    tableBody.append(row);
  }
}

picker.addEventListener("change", () => {
  rows = AudioBatch.describeFiles(picker.files);
  statusMessage.textContent = `${rows.length} fichier(s) sélectionné(s). Aucun contenu audio n’a été lu ou envoyé.`;
  renderRows();
});

exportButton.addEventListener("click", () => {
  const url = URL.createObjectURL(
    new Blob([AudioBatch.toCsv(rows)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "controle-lot-audio.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  statusMessage.textContent = "Rapport CSV préparé sur cet appareil.";
});

renderRows();
