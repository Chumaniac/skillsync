// Both entry points count Unicode code points, including astral characters.
function exceeds(value: string, limit: number) {
  if (value.length <= limit) return false;
  for (const _char of value) if (--limit < 0) return true;
  return false;
}

export function isFilled(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function nameIssue(name: string) {
  if (exceeds(name, 64)) return "名称最多 64 个字符，请缩短名称。";
  if (name !== name.toLowerCase() || !/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(name)) {
    return "用小写字母、数字和单个短横线分隔单词。首尾不要加短横线。";
  }
  return "";
}

export function longDescription(value: string) {
  return exceeds(value, 1024);
}

export function missingFields(fields: Record<string, unknown>) {
  return ["name", "description"].filter(key => !isFilled(fields[key]));
}

export function suggestions(fields: Record<string, unknown>) {
  return [
    isFilled(fields.name) ? nameIssue(fields.name) : "",
    isFilled(fields.description) && longDescription(fields.description) ? "用途说明最多 1024 个字符，请精简。" : "",
  ].filter(Boolean);
}
