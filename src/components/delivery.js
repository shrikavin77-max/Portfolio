export async function deliver(
  { key, email, name, subject, message, captcha, botcheck },
  send = fetch,
  timeout = 12000,
) {
  if (
    !key ||
    botcheck ||
    ![name, message, subject].every((s) => s?.trim()) ||
    !/^\S+@[^\s@]+$/.test(email)
  )
    throw Error('Check the form or use direct email.')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    const response = await send('https://api.web3forms.com/submit', {
      method: 'POST',
      credentials: 'omit',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: key,
        email,
        name,
        subject,
        message,
        'h-captcha-response': captcha,
      }),
    })
    const data = await response.json().catch(() => null)
    if (response.status === 429 || /quota|limit/i.test(data?.message || ''))
      throw Error('Submission limit reached. Please use direct email.')
    if (!response.ok || data?.success !== true)
      throw Error('Submission unconfirmed. Please use direct email.')
  } catch (error) {
    if (controller.signal.aborted)
      throw Error('Timed out. Submission unconfirmed.')
    if (error instanceof TypeError)
      throw Error('Network error. Submission unconfirmed.')
    throw error
  } finally {
    clearTimeout(timer)
  }
}
