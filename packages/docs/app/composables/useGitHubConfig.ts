export function useGitHubConfig() {
  const appConfig = useAppConfig();

  return computed(() =>
    appConfig.github && typeof appConfig.github === "object"
      ? appConfig.github
      : undefined,
  );
}
