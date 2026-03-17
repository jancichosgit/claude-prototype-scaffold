/**
 * Move Selection to Layer
 * Shows a dropdown of all top-level layers. Moves current selection to the chosen layer.
 *
 * No config needed — fully dynamic.
 */

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    var sel = doc.selection;
    if (!sel || sel.length === 0) { alert("Nothing selected."); return; }

    // build layer name list
    var layerNames = [];
    for (var i = 0; i < doc.layers.length; i++) {
        layerNames.push(doc.layers[i].name);
    }
    if (layerNames.length === 0) { alert("No layers found."); return; }

    // --- ScriptUI dialog ---
    var dlg = new Window("dialog", "Move to Layer");
    dlg.orientation = "column";
    dlg.alignChildren = ["fill", "top"];

    dlg.add("statictext", undefined, "Choose target layer:");
    var dd = dlg.add("dropdownlist", undefined, layerNames);
    dd.selection = 0;

    var btns = dlg.add("group");
    btns.alignment = ["right", "bottom"];
    btns.add("button", undefined, "Cancel", { name: "cancel" });
    btns.add("button", undefined, "OK", { name: "ok" });

    if (dlg.show() !== 1) return;

    var targetName = dd.selection.text;
    var targetLayer = doc.layers.getByName(targetName);

    var count = sel.length;
    for (var j = count - 1; j >= 0; j--) {
        sel[j].move(targetLayer, ElementPlacement.PLACEATEND);
    }

    alert("Moved " + count + " item" + (count !== 1 ? "s" : "") + " to \"" + targetName + "\".");
})();
