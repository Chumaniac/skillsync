const button = document.querySelector<HTMLButtonElement>('#inspect-submit');
const nonce = document.querySelector<HTMLMetaElement>('meta[name="client"]')?.content;

async function inspect(path: string, result: HTMLElement): Promise<void> {
  result.textContent = '核验中…';
  try {
    const response = await fetch('/api/inspect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SkillSync-Client': nonce ?? '' },
      body: JSON.stringify({ path }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || '核验未完成。');
    const { pass, warn, fail, unknown } = data.summary;
    result.textContent = `通过 ${pass} 项，警告 ${warn} 项，失败 ${fail} 项，待确认 ${unknown} 项。`;
  } catch (error) {
    result.textContent = error instanceof Error ? error.message : '核验未完成，请重试。';
  }
}

button?.addEventListener('click', async () => {
  const inputs = [...document.querySelectorAll<HTMLInputElement>('[data-inspect-input]')];
  if (!inputs.every(input => input.reportValidity())) return;
  button.disabled = true;
  inputs.forEach(input => { input.readOnly = true; });
  try {
    await Promise.all(inputs.map(input => {
      const result = document.getElementById(input.dataset.inspectInput ?? '');
      return result && inspect(input.value.trim(), result);
    }));
  } finally {
    inputs.forEach(input => { input.readOnly = false; });
    button.disabled = false;
  }
});

export {};
