/**
 * Tree View / Inventory Export
 * Dumps the full document structure to a file (TXT, CSV, or JSON).
 * Shows layers, sublayers, groups, items with type/name/bounds/color info.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var OUTPUT_FORMAT  = "TXT";    // "TXT", "CSV", or "JSON"
var INCLUDE_BOUNDS = true;     // include item position/size
var INCLUDE_COLORS = true;     // include fill/stroke color summary
var INCLUDE_HIDDEN = true;     // include hidden layers/items
var INDENT_CHAR    = "  ";     // indentation for TXT tree view
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    if (!doc.saved) { alert("Save the document first."); return; }

    // --- output collectors ---
    var txtLines = [];
    var csvRows  = [];
    var jsonRoot = { document: doc.name, colorMode: String(doc.documentColorSpace), artboards: doc.artboards.length, layers: [] };

    // --- helpers ---
    function boundsStr(item) {
        if (!INCLUDE_BOUNDS) return "";
        try {
            var gb = item.geometricBounds;
            var x = Math.round(gb[0]);
            var y = Math.round(gb[1]);
            var w = Math.round(gb[2] - gb[0]);
            var h = Math.round(gb[1] - gb[3]);
            return " [x:" + x + " y:" + y + " w:" + w + " h:" + h + "]";
        } catch (e) { return ""; }
    }

    function colorStr(item) {
        if (!INCLUDE_COLORS) return "";
        var parts = [];
        try {
            if (item.filled)  parts.push("fill:" + item.fillColor.typename);
            if (item.stroked) parts.push("stroke:" + item.strokeColor.typename + " " + Math.round(item.strokeWidth * 100) / 100 + "pt");
        } catch (e) { /* not a path-like item */ }
        return parts.length > 0 ? " {" + parts.join(", ") + "}" : "";
    }

    function csvSafe(str) {
        if (str.indexOf(",") >= 0 || str.indexOf('"') >= 0) {
            return '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
    }

    // --- TXT walker ---
    function walkTxt(layer, depth) {
        if (!INCLUDE_HIDDEN && !layer.visible) return;

        var indent = "";
        for (var d = 0; d < depth; d++) indent += INDENT_CHAR;

        var status = [];
        if (!layer.visible) status.push("hidden");
        if (layer.locked)   status.push("locked");
        var statusStr = status.length > 0 ? " (" + status.join(", ") + ")" : "";

        txtLines.push(indent + "LAYER: " + layer.name + statusStr);

        for (var i = 0; i < layer.pageItems.length; i++) {
            walkItemTxt(layer.pageItems[i], depth + 1);
        }
        for (var s = 0; s < layer.layers.length; s++) {
            walkTxt(layer.layers[s], depth + 1);
        }
    }

    function walkItemTxt(item, depth) {
        if (!INCLUDE_HIDDEN && item.hidden) return;

        var indent = "";
        for (var d = 0; d < depth; d++) indent += INDENT_CHAR;

        var line = indent + item.typename + ": " + (item.name || "(unnamed)");
        line += boundsStr(item);
        line += colorStr(item);
        if (item.hidden) line += " [hidden]";
        txtLines.push(line);

        if (item.typename === "GroupItem") {
            for (var g = 0; g < item.pageItems.length; g++) {
                walkItemTxt(item.pageItems[g], depth + 1);
            }
        }
    }

    // --- CSV walker ---
    function walkCsv(layer, path) {
        if (!INCLUDE_HIDDEN && !layer.visible) return;
        var lPath = path + "/" + layer.name;

        for (var i = 0; i < layer.pageItems.length; i++) {
            walkItemCsv(layer.pageItems[i], lPath);
        }
        for (var s = 0; s < layer.layers.length; s++) {
            walkCsv(layer.layers[s], lPath);
        }
    }

    function walkItemCsv(item, path) {
        if (!INCLUDE_HIDDEN && item.hidden) return;
        var iPath = path + "/" + (item.name || "(unnamed)");

        var bounds = "";
        try {
            var gb = item.geometricBounds;
            bounds = Math.round(gb[0]) + ";" + Math.round(gb[1]) + ";" +
                     Math.round(gb[2] - gb[0]) + ";" + Math.round(gb[1] - gb[3]);
        } catch (e) {}

        var fill = "", stroke = "";
        try {
            if (item.filled) fill = item.fillColor.typename;
            if (item.stroked) stroke = item.strokeColor.typename + " " + Math.round(item.strokeWidth * 100) / 100 + "pt";
        } catch (e) {}

        csvRows.push([csvSafe(iPath), item.typename, csvSafe(item.name || ""), bounds, fill, stroke, item.hidden ? "hidden" : ""].join(","));

        if (item.typename === "GroupItem") {
            for (var g = 0; g < item.pageItems.length; g++) {
                walkItemCsv(item.pageItems[g], iPath);
            }
        }
    }

    // --- JSON walker ---
    function walkJson(layer) {
        if (!INCLUDE_HIDDEN && !layer.visible) return null;

        var obj = {
            name: layer.name,
            visible: layer.visible,
            locked: layer.locked,
            items: [],
            sublayers: []
        };

        for (var i = 0; i < layer.pageItems.length; i++) {
            var iObj = walkItemJson(layer.pageItems[i]);
            if (iObj) obj.items.push(iObj);
        }
        for (var s = 0; s < layer.layers.length; s++) {
            var sObj = walkJson(layer.layers[s]);
            if (sObj) obj.sublayers.push(sObj);
        }
        return obj;
    }

    function walkItemJson(item) {
        if (!INCLUDE_HIDDEN && item.hidden) return null;

        var obj = {
            type: item.typename,
            name: item.name || ""
        };

        if (INCLUDE_BOUNDS) {
            try {
                var gb = item.geometricBounds;
                obj.bounds = { x: Math.round(gb[0]), y: Math.round(gb[1]), w: Math.round(gb[2] - gb[0]), h: Math.round(gb[1] - gb[3]) };
            } catch (e) {}
        }

        if (INCLUDE_COLORS) {
            try {
                if (item.filled)  obj.fill = item.fillColor.typename;
                if (item.stroked) obj.stroke = { color: item.strokeColor.typename, width: Math.round(item.strokeWidth * 100) / 100 };
            } catch (e) {}
        }

        obj.hidden = item.hidden;

        if (item.typename === "GroupItem") {
            obj.children = [];
            for (var g = 0; g < item.pageItems.length; g++) {
                var cObj = walkItemJson(item.pageItems[g]);
                if (cObj) obj.children.push(cObj);
            }
        }

        return obj;
    }

    // --- run the walk ---
    var format = OUTPUT_FORMAT.toUpperCase();

    if (format === "TXT") {
        txtLines.push("Document: " + doc.name);
        txtLines.push("Color mode: " + doc.documentColorSpace);
        txtLines.push("Artboards: " + doc.artboards.length);
        txtLines.push("Top-level layers: " + doc.layers.length);
        txtLines.push("────────────────────────────────────────");
        for (var L = 0; L < doc.layers.length; L++) {
            walkTxt(doc.layers[L], 0);
        }
    } else if (format === "CSV") {
        csvRows.push("path,type,name,bounds(x;y;w;h),fill,stroke,visibility");
        for (var L2 = 0; L2 < doc.layers.length; L2++) {
            walkCsv(doc.layers[L2], "");
        }
    } else { // JSON
        for (var L3 = 0; L3 < doc.layers.length; L3++) {
            var lObj = walkJson(doc.layers[L3]);
            if (lObj) jsonRoot.layers.push(lObj);
        }
    }

    // --- write file ---
    var baseName = doc.name.replace(/\.[^.]+$/, "");
    var extMap = { TXT: ".txt", CSV: ".csv", JSON: ".json" };
    var ext = extMap[format] || ".txt";
    var outPath = doc.path + "/" + baseName + "_tree" + ext;
    var f = new File(outPath);

    f.open("w");
    f.encoding = "UTF-8";

    if (format === "TXT") {
        f.write(txtLines.join("\n"));
    } else if (format === "CSV") {
        f.write(csvRows.join("\n"));
    } else {
        // simple JSON serializer (ExtendScript has no JSON.stringify)
        f.write(jsonSerialize(jsonRoot, 0));
    }

    f.close();

    alert("Tree exported: " + outPath);

    // --- minimal JSON serializer for ExtendScript ---
    function jsonSerialize(obj, depth) {
        var ind = "";
        var ind2 = "";
        for (var d = 0; d < depth; d++) ind += "  ";
        ind2 = ind + "  ";

        if (obj === null || obj === undefined) return "null";
        if (typeof obj === "boolean") return obj ? "true" : "false";
        if (typeof obj === "number") return String(obj);
        if (typeof obj === "string") return '"' + obj.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r") + '"';

        if (obj instanceof Array) {
            if (obj.length === 0) return "[]";
            var arrParts = [];
            for (var a = 0; a < obj.length; a++) {
                arrParts.push(ind2 + jsonSerialize(obj[a], depth + 1));
            }
            return "[\n" + arrParts.join(",\n") + "\n" + ind + "]";
        }

        // object
        var keys = [];
        for (var k in obj) {
            if (obj.hasOwnProperty(k)) keys.push(k);
        }
        if (keys.length === 0) return "{}";
        var objParts = [];
        for (var ki = 0; ki < keys.length; ki++) {
            objParts.push(ind2 + '"' + keys[ki] + '": ' + jsonSerialize(obj[keys[ki]], depth + 1));
        }
        return "{\n" + objParts.join(",\n") + "\n" + ind + "}";
    }
})();
