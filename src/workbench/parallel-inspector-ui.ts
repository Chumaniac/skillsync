const button = document.querySelector<HTMLButtonElement>('#inspect-submit');
const nonce = document.querySelector<HTMLMetaElement>('meta[name="client"]')?.content;

async function inspect(path: string): Promise<string> {
  try {
    const response = await fetch('/api/inspect', {
      method: 'POST', signal: AbortSignal.timeout(120_000),
      headers: { 'Content-Type': 'application/json', 'X-SkillSync-Client': nonce ?? '' },
      body: JSON.stringify({ path }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || '核验未完成。');
    const { pass, warn, fail, unknown } = data.summary;
    return `通过 ${pass} 项，警告 ${warn} 项，失败 ${fail} 项，待确认 ${unknown} 项。`;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') return '等待超时，请稍后重新核验。';
    return error instanceof Error ? error.message : '核验未完成，请重试。';
  }
}

button?.addEventListener('click', async () => {
  const inputs = [...document.querySelectorAll<HTMLInputElement>('[data-inspect-input]')];
  if (!inputs.every(input => input.reportValidity())) return;
  button.disabled = true;
  inputs.forEach(input => { input.readOnly = true; });
  try {
    const requests = new Map<string, Promise<string>>();
    await Promise.all(inputs.map(async input => {
      const result = document.getElementById(input.dataset.inspectInput ?? '');
      if (!result) return;
      result.textContent = '核验中…';
      const path = input.value.trim();
      const request = requests.get(path) ?? inspect(path);
      requests.set(path, request);
      result.textContent = await request;
    }));
  } finally {
    inputs.forEach(input => { input.readOnly = false; });
    button.disabled = false;
  }
});

export {};
