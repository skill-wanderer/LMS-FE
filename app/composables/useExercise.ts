/**
 * Answers for one interactive exercise, kept in this browser only.
 * Saved answers load after mount, so the server and first client render match.
 */
export function useExercise<T extends object>(name: string, blank: () => T) {
  const answers = useLocalStorage<T>(`dojo-interactive:${name}`, blank, {
    initOnMounted: true,
    mergeDefaults: true,
    writeDefaults: false,
  })

  function clear() {
    answers.value = blank()
  }

  return { answers, clear }
}
