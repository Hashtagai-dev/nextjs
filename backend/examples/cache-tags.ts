// Reference: naming cache tags so that a change invalidates exactly the pages that show it. Reads are
// tagged when fetched (fetch(..., { next: { tags } }) or 'use cache' + cacheTag); mutations call
// revalidateTag for every tag their change affects. Keeping both sides in one module avoids the classic
// bug: a page tagged "project:1" that a mutation forgets to invalidate.
export const tags = {
  projectList: (teamId: string) => `team:${teamId}:projects`,
  project: (projectId: string) => `project:${projectId}`,
  projectMembers: (projectId: string) => `project:${projectId}:members`,
  user: (userId: string) => `user:${userId}`,
} as const;

export type Mutation =
  | { type: 'project.created'; teamId: string; projectId: string }
  | { type: 'project.renamed'; teamId: string; projectId: string }
  | { type: 'project.deleted'; teamId: string; projectId: string }
  | { type: 'member.added'; projectId: string; userId: string }
  | { type: 'user.renamed'; userId: string; projectIds: string[] };   // names appear on member lists

/** Every tag a mutation makes stale. Exhaustive: adding a mutation type without tags fails to compile. */
export function tagsToRevalidate(mutation: Mutation): string[] {
  switch (mutation.type) {
    case 'project.created':
      return [tags.projectList(mutation.teamId)];
    case 'project.renamed':
    case 'project.deleted':
      return [tags.projectList(mutation.teamId), tags.project(mutation.projectId)];
    case 'member.added':
      return [tags.projectMembers(mutation.projectId), tags.user(mutation.userId)];
    case 'user.renamed':
      return [tags.user(mutation.userId), ...mutation.projectIds.map(tags.projectMembers)];
    default: {
      const unhandled: never = mutation;
      throw new Error(`No cache tags for ${JSON.stringify(unhandled)}`);
    }
  }
}
