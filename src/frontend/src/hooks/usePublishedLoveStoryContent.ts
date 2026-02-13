import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function usePublishedLoveStoryContent() {
  const { actor, isFetching: isActorFetching } = useActor();

  const query = useQuery<string | null>({
    queryKey: ['publishedLoveStory'],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getPublishedContent();
      return result;
    },
    enabled: !!actor && !isActorFetching,
    staleTime: 0, // Always refetch to get latest published content
  });

  return {
    publishedContent: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isSuccess: query.isSuccess,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
