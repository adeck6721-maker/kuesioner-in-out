/*  PENERIMA DATA KUESIONER IN-OUT ACEH JAYA  (Google Apps Script)
    Menerima satu wawancara dari aplikasi lalu menyimpannya sebagai satu baris di Google Sheet.
    - Wawancara yang sama (kolom ID sama) hanya diperbarui, tidak dobel.
    - Kolom baru otomatis ditambahkan ke sebelah kanan bila kuesioner berubah.
    LANGKAH: ganti KODE_RAHASIA di bawah, lalu Deploy sebagai Web app (lihat panduan). */
var KODE_RAHASIA = "GANTI_DENGAN_KODE_RAHASIA";   // harus SAMA dengan yang diisi di aplikasi
var NAMA_SHEET   = "Data";
var ZONA_WAKTU   = "Asia/Jakarta";

function out_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e){
  var p = (e && e.parameter) || {};
  if (p.ping && p.key === KODE_RAHASIA) {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NAMA_SHEET);
    return out_({ ok: true, baris: sh ? Math.max(0, sh.getLastRow() - 1) : 0 });
  }
  if (p.ping) return out_({ ok: false, error: "kode salah" });
  return out_({ ok: true, info: "Layanan kuesioner aktif" });
}

function doPost(e){
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var d = JSON.parse(e.postData.contents);
    if (d.key !== KODE_RAHASIA) return out_({ ok: false, error: "kode salah" });
    var obj = d.data || {};
    if (!obj.ID) return out_({ ok: false, error: "data tanpa ID" });
    obj["Waktu masuk"] = Utilities.formatDate(new Date(), ZONA_WAKTU, "yyyy-MM-dd HH:mm:ss");

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(NAMA_SHEET) || ss.insertSheet(NAMA_SHEET);
    var lastCol = sh.getLastColumn();
    var header = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0] : [];
    Object.keys(obj).forEach(function(n){ if (header.indexOf(n) < 0) header.push(n); });
    if (header.length > lastCol) {
      sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
    var row = header.map(function(h){ return obj[h] === undefined ? "" : obj[h]; });
    var fmt = row.map(function(v){ return typeof v === "number" ? "General" : "@"; }); // teks tetap teks
    var idCol = header.indexOf("ID") + 1, rowNo = 0, lastRow = sh.getLastRow();
    if (lastRow > 1) {
      var ids = sh.getRange(2, idCol, lastRow - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(obj.ID)) { rowNo = i + 2; break; }
    }
    var target = rowNo || (lastRow + 1);
    var rg = sh.getRange(target, 1, 1, header.length);
    rg.setNumberFormats([fmt]); rg.setValues([row]);
    return out_({ ok: true, baris: target, diperbarui: !!rowNo });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
