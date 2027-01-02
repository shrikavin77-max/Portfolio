/** Optional future implementation must run inference behind an authenticated server.
 * Only pass a consented, redacted description. Never include sender details. */
export interface RequirementsAssistant {
  suggest(description: string, signal: AbortSignal): Promise<{
    questions: string[]
    suggestedFeatures: string[]
  }>
}
