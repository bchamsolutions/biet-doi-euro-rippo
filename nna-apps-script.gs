/**
 * Máy chủ nhỏ cho app "Ngôn ngữ Anh · HK1" – lưu trên Google Sheets của học viên.
 *
 * CÀI ĐẶT (1 lần, làm trên MÁY TÍNH):
 *  1. Mở https://script.google.com/create (đăng nhập Google của chị).
 *  2. Xoá hết mã mẫu → dán toàn bộ mã này → bấm 💾 Lưu.
 *  3. Trên thanh công cụ chọn hàm "setup" → bấm ▶ Chạy → cấp quyền
 *     (Xem lại quyền → chọn tài khoản → Nâng cao → Đi tới… (không an toàn) → Cho phép).
 *     Ô "Nhật ký thực thi" hiện MÃ HỌC VIÊN, MÃ PIN THẦY và link Google Sheets vừa tạo.
 *  4. Triển khai → Tùy chọn triển khai mới → ⚙ chọn "Ứng dụng web"
 *     Thực thi với tư cách: Tôi · Người có quyền truy cập: Bất kỳ ai → Triển khai → sao chép URL (đuôi /exec).
 *  5. Trong app: Kết nối Thầy → dán URL + MÃ HỌC VIÊN → Lưu & kiểm tra.
 * Đổi mã khi bị lộ: chọn hàm "doiMa" → Chạy.
 */

const TABS = {
  cfg: ['CauHinh', ['Mục', 'Giá trị', 'Ghi chú']],
  day: ['TienDo', ['Ngày', 'Phút học', 'Thẻ từ', 'Câu hỏi', 'Câu đúng', 'Nghe chép', 'Lượt nói', 'Việc trong ngày']],
  asg: ['BaiGiao', ['ID', 'Ngày giao', 'Hạn', 'Môn', 'Loại', 'Phạm vi', 'Số lượng', 'Ghi chú của thầy', 'Trạng thái', 'Ngày xong', 'Điểm', 'Chi tiết']],
  note: ['NhanXet', ['Thời gian', 'Người viết', 'Nội dung', 'Liên quan']],
  essay: ['BaiViet', ['Đề', 'Bài viết', 'Cập nhật']],
  state: ['_state', ['json (tự động – không sửa)']]
};

function ss_() {
  let ss = null; try { ss = SpreadsheetApp.getActive(); } catch (e) {}
  if (ss) return ss;
  const p = PropertiesService.getScriptProperties(), id = p.getProperty('SS_ID');
  if (id) return SpreadsheetApp.openById(id);
  ss = SpreadsheetApp.create('NNA – Tiến độ học'); p.setProperty('SS_ID', ss.getId()); return ss;
}
function sh_(k) {
  const ss = ss_();
  const [name, head] = TABS[k];
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); s.setFrozenRows(1); }
  return s;
}

function setup() {
  Object.keys(TABS).forEach(sh_);
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('STUDENT_KEY')) doiMa();
  sh_('state').hideSheet();
  const ss = ss_(), d = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (d && ss.getSheets().length > 1) ss.deleteSheet(d);
  console.log('MÃ HỌC VIÊN: ' + p.getProperty('STUDENT_KEY'));
  console.log('MÃ PIN THẦY: ' + p.getProperty('TEACHER_PIN'));
  console.log('Google Sheets dữ liệu: ' + ss.getUrl());
  console.log('Tiếp theo: Triển khai → Tùy chọn triển khai mới → Ứng dụng web.');
}

function doiMa() {
  const p = PropertiesService.getScriptProperties();
  const sk = 'hv-' + Utilities.getUuid().replace(/-/g, '').slice(0, 20);
  const pin = Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase();
  p.setProperties({ STUDENT_KEY: sk, TEACHER_PIN: pin });
  const s = sh_('cfg');
  s.getRange(2, 1, 2, 3).setValues([
    ['MÃ HỌC VIÊN', sk, 'Dán vào app của học viên (Kết nối Thầy). Không gửi cho người khác.'],
    ['MÃ PIN THẦY', pin, 'App tự tạo link cho thầy kèm mã này.']
  ]);
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return out_({ ok: true, app: 'nna-hk1' }); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const p = PropertiesService.getScriptProperties();
    const role = b.k && b.k === p.getProperty('STUDENT_KEY') ? 'hv' : (b.k && b.k === p.getProperty('TEACHER_PIN') ? 'gv' : '');
    if (!role) return out_({ ok: false, err: 'Sai mã' });
    const f = (role === 'hv' ? HV : GV)[b.a];
    if (!f) return out_({ ok: false, err: 'Lệnh không hợp lệ' });
    return out_(Object.assign({ ok: true, role: role }, f(b) || {}));
  } catch (err) { return out_({ ok: false, err: String(err) }); }
  finally { lock.releaseLock(); }
}

// ---------- lưu trạng thái dạng chuỗi chia khúc ----------
function putState_(obj) {
  const s = sh_('state'), j = JSON.stringify(obj), n = 45000, rows = [];
  for (let i = 0; i < j.length; i += n) rows.push([j.slice(i, i + n)]);
  s.getRange(2, 1, Math.max(s.getLastRow(), 2), 1).clearContent();
  if (rows.length) s.getRange(2, 1, rows.length, 1).setValues(rows);
}
function getState_() {
  const s = sh_('state'), r = s.getLastRow();
  if (r < 2) return null;
  const j = s.getRange(2, 1, r - 1, 1).getValues().map(x => x[0]).join('');
  try { return JSON.parse(j); } catch (e) { return null; }
}

function rows_(k) {
  const s = sh_(k), r = s.getLastRow(), c = TABS[k][1].length;
  return r < 2 ? [] : s.getRange(2, 1, r - 1, c).getValues();
}
const iso_ = d => d instanceof Date ? Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(d || '');
function assigns_() {
  return rows_('asg').filter(r => r[0]).map(r => ({ id: String(r[0]), at: iso_(r[1]), due: iso_(r[2]), sid: r[3], type: r[4], scope: r[5], n: r[6], note: r[7], status: r[8] || 'mới', doneAt: iso_(r[9]), score: r[10], detail: r[11] }));
}
function notes_() { return rows_('note').filter(r => r[2]).map(r => ({ t: String(r[0]), who: r[1], text: r[2], ref: r[3] })); }

// ---------- lệnh của học viên ----------
const HV = {
  pull: () => ({ state: getState_(), assigns: assigns_(), notes: notes_(), pin: PropertiesService.getScriptProperties().getProperty('TEACHER_PIN') }),
  push: b => {
    const st = b.state || {};
    putState_({ S: st, snap: b.snap || {}, at: new Date().toISOString() });
    // bảng tiến độ theo ngày (dễ đọc trong Sheets)
    const s = sh_('day'), have = {};
    rows_('day').forEach((r, i) => have[iso_(r[0])] = i + 2);
    Object.keys(st.days || {}).sort().forEach(d => {
      const x = st.days[d], row = [d, Math.round((x.sec || 0) / 60), x.cards || 0, x.q || 0, x.qok || 0, x.dict || 0, x.speak || 0, Object.keys(x.done || {}).join(', ')];
      if (have[d]) s.getRange(have[d], 1, 1, row.length).setValues([row]); else { s.appendRow(row); have[d] = s.getLastRow(); }
    });
    // bài viết
    const e = sh_('essay'); const er = rows_('essay'), idx = {};
    er.forEach((r, i) => idx[r[0]] = i + 2);
    (st.essays || []).filter(x => x.t && x.t.trim()).forEach(x => {
      const row = [x.p, x.t, new Date()];
      if (idx[x.p]) { if (String(er[idx[x.p] - 2][1]) !== x.t) e.getRange(idx[x.p], 1, 1, 3).setValues([row]); } else e.appendRow(row);
    });
    return { assigns: assigns_(), notes: notes_() };
  },
  done: b => {
    const s = sh_('asg'), r = rows_('asg');
    const i = r.findIndex(x => String(x[0]) === String(b.id));
    if (i < 0) return { err: 'Không thấy bài' };
    s.getRange(i + 2, 9, 1, 4).setValues([['xong', new Date(), b.score == null ? '' : b.score, b.detail || '']]);
    return { assigns: assigns_() };
  },
  note: b => { sh_('note').appendRow([new Date().toISOString(), 'Học viên', b.text, b.ref || '']); return { notes: notes_() }; }
};

// ---------- lệnh của thầy ----------
const GV = {
  overview: () => { const st = getState_() || {}; return { snap: st.snap || {}, at: st.at || '', days: (st.S || {}).days || {}, ehist: (st.S || {}).ehist || [], essays: (st.S || {}).essays || [], exams: (st.S || {}).exams || {}, streak: (st.S || {}).streak || {}, assigns: assigns_(), notes: notes_() }; },
  assign: b => {
    const id = 'B' + Date.now().toString(36);
    sh_('asg').appendRow([id, new Date(), b.due || '', b.sid || '', b.type || '', b.scope == null ? '' : String(b.scope), b.n || '', b.note || '', 'mới', '', '', '']);
    return { assigns: assigns_() };
  },
  del: b => {
    const s = sh_('asg'), r = rows_('asg');
    const i = r.findIndex(x => String(x[0]) === String(b.id));
    if (i >= 0) s.deleteRow(i + 2);
    return { assigns: assigns_() };
  },
  note: b => { sh_('note').appendRow([new Date().toISOString(), 'Thầy Đức Anh', b.text, b.ref || '']); return { notes: notes_() }; }
};
