// 生成标准 RFC 5545 .ics 日历文件（支持 iPhone / macOS 日历一键导入并自带提前闹钟提醒）

const utf8Encoder = new TextEncoder();

function escapeIcsText(str = "") {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function utf8ByteLength(str) {
  return utf8Encoder.encode(str).length;
}

// RFC 5545 §3.1：单行不超过 75 UTF-8 字节，按完整 Unicode 码点折行，绝不截断多字节字符
function foldIcsLine(line, maxOctets = 75) {
  if (utf8ByteLength(line) <= maxOctets) return line;
  const parts = [];
  let current = "";
  let currentBytes = 0;

  for (const ch of line) {
    const chBytes = utf8ByteLength(ch);
    const limit = parts.length === 0 ? maxOctets : maxOctets - 1; // 续行首空格占 1 字节
    if (current && currentBytes + chBytes > limit) {
      parts.push(parts.length === 0 ? current : ` ${current}`);
      current = ch;
      currentBytes = chBytes;
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }

  if (current) {
    parts.push(parts.length === 0 ? current : ` ${current}`);
  }
  return parts.join("\r\n");
}

function formatLocalDateTime(dateStr, timeStr, offsetMinutes = 0) {
  const [y, m, d] = String(dateStr || "2027-01-01").split("-").map(Number);
  const [hh, mm] = String(timeStr || "09:00").split(":").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, hh, mm + offsetMinutes, 0));
  const pad = (n) => String(n).padStart(2, "0");
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00`;
}

export function buildAlarmsIcs(alarms) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const dtstamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Changsha Trip 2027//Travel Planner//CN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:长沙元旦行前抢票与预约提醒",
    "X-WR-TIMEZONE:Asia/Shanghai",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Shanghai",
    "X-LIC-LOCATION:Asia/Shanghai",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:+0800",
    "TZOFFSETTO:+0800",
    "TZNAME:CST",
    "DTSTART:19700101T000000",
    "END:STANDARD",
    "END:VTIMEZONE"
  ];

  alarms.forEach((a) => {
    const start = formatLocalDateTime(a.date, a.time, 0);
    const end = formatLocalDateTime(a.date, a.time, 20);
    const remind = Number.isFinite(Number(a.remindMinutes)) ? Number(a.remindMinutes) : 5;
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${a.id}@changsha-trip-2027`);
    lines.push(`DTSTAMP:${dtstamp}`);
    lines.push(`DTSTART;TZID=Asia/Shanghai:${start}`);
    lines.push(`DTEND;TZID=Asia/Shanghai:${end}`);
    lines.push(`SUMMARY:${escapeIcsText(a.title)}`);
    lines.push(`LOCATION:${escapeIcsText(a.channel || "")}`);
    lines.push(`DESCRIPTION:${escapeIcsText(a.detail || "")}`);
    if (remind > 0) {
      lines.push("BEGIN:VALARM");
      lines.push(`TRIGGER:-PT${remind}M`);
      lines.push("ACTION:DISPLAY");
      lines.push(`DESCRIPTION:${escapeIcsText(a.title)}`);
      lines.push("END:VALARM");
    }
    lines.push("BEGIN:VALARM");
    lines.push("TRIGGER:PT0M");
    lines.push("ACTION:DISPLAY");
    lines.push(`DESCRIPTION:${escapeIcsText("到点提醒：" + a.title)}`);
    lines.push("END:VALARM");
    lines.push("END:VEVENT");
  });

  lines.push("END:VCALENDAR");
  return `${lines.map((line) => foldIcsLine(line)).join("\r\n")}\r\n`;
}

export function downloadIcs(alarms, filename = "changsha-2027-alarms.ics") {
  const content = buildAlarmsIcs(alarms);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
